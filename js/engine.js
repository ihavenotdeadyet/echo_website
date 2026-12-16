/* =========================================================
   Echo · 本地推断层
   ---------------------------------------------------------
   职责只有一件：把一句/一段输入，变成一张能渲染的解析结果。
   上层 app.js 不关心"怎么找出来的"。

   ★ 接真模型时只改这里的 decode()：把 body 换成 fetch，
     返回同样的形状即可。app.js 一行也不用动。
     其余函数（normalize / keyOf / contentOf / siblings）都是
     本地查表用的，接模型后可以留着做兜底。

   返回形状：
     { ok, item, confidence, how, needScene, scenes }
       ok        false = 词典里没有，item 是兜底文案
       item      data.js 里那条语料（或兜底对象）
       confidence 0–1
       how       给"依据"面板看的匹配说明
       needScene  该词有 ≥2 个场景、且用户没说场景
       scenes     可选场景名（中文原文，用于下拉）
   ========================================================= */

const EchoEngine = (() => {
  /* 句读、空格、引号全部去掉再比：用户粘贴时常带全角标点 */
  function normalize(s) {
    return String(s == null ? "" : s)
      .replace(/[。！？，、；：\s~～!?.,;:"'“”‘’（）()【】\[\]]/g, "");
  }

  function keyOf(d) {
    return (d && (d.core || d.target || d.zh)) || "";
  }

  /* 教学语言内容：缺该语言就回落英语，再缺回落中文 */
  function contentOf(item) {
    if (!item || !item.content) return {};
    const c = item.content;
    const lang = typeof teachLang !== "undefined" ? teachLang : "en";
    return c[lang] || c.en || c.zh || {};
  }

  /* 同一个词的其它语料：这是"同句异景"的来源，词卡背面与追问都用它 */
  function siblingsOf(item) {
    const key = normalize(keyOf(item));
    if (!key) return [];
    return DECODE_ALL.filter((d) => normalize(keyOf(d)) === key && d !== item);
  }

  /* 同一个词的全部候选（含自己），按语料原顺序：
     连续追问的收敛就靠从这份候选里按场景 / 关系 / 说话人逐轮筛 */
  function candidatesOf(item) {
    const key = normalize(keyOf(item));
    if (!key) return item ? [item] : [];
    return DECODE_ALL.filter((d) => normalize(keyOf(d)) === key);
  }

  /* 拆输入：按换行与句末标点切成若干句，顺带认出 "A:" / "我:" 这类说话人前缀 */
  /* 按句末标点切句。不用正则的"后行断言"——Safari 16.4 以前
     遇到 (?<=) 会直接解析失败，整份 engine.js 都不执行 */
  function splitSentences(line) {
    const out = [];
    let cur = "";
    for (const ch of line) {
      cur += ch;
      if ("。！？!?".indexOf(ch) >= 0) {
        if (cur.trim()) out.push(cur.trim());
        cur = "";
      }
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  }

  function splitLines(text) {
    return String(text || "")
      .split(/[\n]+/)
      .map((l) => l.trim())
      .filter(Boolean)
      .reduce((acc, line) => acc.concat(splitSentences(line)), []);
  }

  function speakerCount(text) {
    const set = new Set();
    const re = /(^|[\s，,。])(我|你|他|她|对方|室友|老师|同事|朋友|A|B|甲|乙)\s*[:：]/g;
    let m;
    while ((m = re.exec(text))) set.add(m[2]);
    return set.size || (splitLines(text).length > 1 ? 2 : 1);
  }

  /* 在整段文本里找出最可能被解码的那一条：
     1) 整句等于某个目标短语
     2) 某条语料的原句完整出现在文本里（越长越具体）
     3) 目标短语出现在文本里
     同一档里，句子越靠后越可能是"需要解释的那一句"——提问方通常在前、回应在后 */
  function match(text) {
    const n = normalize(text);
    if (!n) return null;

    const lines = splitLines(text);
    const lastNorm = normalize(lines[lines.length - 1] || text);

    const byTarget = DECODE_ALL.filter((d) => normalize(keyOf(d)) === lastNorm);
    if (byTarget.length) {
      return { item: pickBest(byTarget, text), how: "exact-target", score: 0.9 };
    }

    const contained = DECODE_ALL
      .filter((d) => {
        const z = normalize(d.zh);
        return z && n.includes(z);
      })
      .sort((a, b) => normalize(b.zh).length - normalize(a.zh).length);
    if (contained.length) {
      return { item: pickBest(contained, text), how: "line-in-text", score: 0.84 };
    }

    const loose = DECODE_ALL
      .filter((d) => {
        const k = normalize(keyOf(d));
        return k && n.includes(k);
      })
      .sort((a, b) => normalize(keyOf(b)).length - normalize(keyOf(a)).length);
    if (loose.length) {
      return { item: pickBest(loose, text), how: "word-in-text", score: 0.66 };
    }

    const twoWay = DECODE_ALL
      .filter((d) => {
        const z = normalize(d.zh);
        return z && (z.includes(n) || n.includes(z));
      })
      .sort((a, b) => normalize(b.zh).length - normalize(a.zh).length);
    if (twoWay.length) {
      return { item: pickBest(twoWay, text), how: "partial", score: 0.58 };
    }

    return null;
  }

  /* 一个词命中多条语料时选哪条：
     文本里出现了场景关键词就优先它，否则取第一条（语料按常用度排过） */
  function pickBest(list, text) {
    if (list.length === 1) return list[0];
    const t = String(text || "");
    const hit = list.find((d) => d.scene && d.scene.zh && t.includes(d.scene.zh));
    return hit || list[0];
  }

  function scenesOf(item) {
    const key = normalize(keyOf(item));
    const set = [];
    DECODE_ALL.forEach((d) => {
      if (normalize(keyOf(d)) !== key || !d.scene) return;
      const zh = d.scene.zh;
      if (!set.some((s) => s.zh === zh)) set.push({ zh, en: d.scene.en || zh });
    });
    return set;
  }

  function wait(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }

  /* 兜底：词典里没有。不假装知道，给出"贴上下文"的引导 */
  function fallbackItem(text) {
    return {
      id: "unknown",
      zh: String(text || "").trim(),
      core: "",
      target: "",
      pinyin: "",
      content: {
        en: {
          literal: "—",
          intent:
            "Not in the local dictionary yet. Paste the lines around it (A: … / B: …) and the shape of the exchange usually gives it away.",
          relation: "",
          emotion: "Unclear",
          confidence: 0,
          replies: [],
        },
        zh: {
          literal: "—",
          intent: "这句还没有收录进本地词典。把前后两句一起贴进来，从对话的形状通常能看出问题在哪。",
          relation: "",
          emotion: "待判断",
          confidence: 0,
          replies: [],
        },
      },
    };
  }

  /**
   * 解码入口。接真模型时只替换这个函数的实现。
   * @param {{text:string, scene?:string, relation?:string, speaker?:string, refsText?:string}} input
   */
  function decode(input) {
    const text = String((input && input.text) || "").trim();
    const refsText = String((input && input.refsText) || "").trim();
    if (!text) {
      return Promise.resolve({ ok: false, item: fallbackItem(text), confidence: 0, how: "empty" });
    }

    /* 本地也留一点节奏：0 毫秒出结果会让人以为没在算，
       450ms 是上一版实测下来「在被读」和「不必等」之间的值 */
    /* 刻意不用 async/await：微信内置内核里一旦解析不了，
       整份脚本都不执行，页面看着在、点哪儿都没反应 */
    return wait(420).then(function () {
      /* 引用了别的会话：当前这句自己命中不了词典时，拿着引用内容一起找 */
      const hit = match(text) || (refsText ? match(refsText + "\n" + text) : null);
      if (!hit) {
        return { ok: false, item: fallbackItem(text), confidence: 0, how: "no-match" };
      }

      /* 用户在追问里答过的维度：在同词的候选语料里逐项筛，筛到哪条算哪条，
         每对上一项就提一点置信度 */
      let item = hit.item;
      let score = hit.score;
      const sceneWanted = input && input.scene;
      const relationWanted = input && input.relation;
      const speakerWanted = input && input.speaker;
      if (sceneWanted || relationWanted || speakerWanted) {
        const key = normalize(keyOf(item));
        let pool = DECODE_ALL.filter((d) => normalize(keyOf(d)) === key);
        let matched = 0;
        if (sceneWanted) {
          const byScene = pool.filter((d) => d.scene && d.scene.zh === sceneWanted);
          if (byScene.length) {
            pool = byScene;
            matched += 1;
          }
        }
        if (relationWanted) {
          const byRel = pool.filter((d) => d.relation && d.relation.zh === relationWanted);
          if (byRel.length) {
            pool = byRel;
            matched += 1;
          }
        }
        if (speakerWanted) {
          const bySpeaker = pool.filter((d) => (d.targetSpeaker || "self") === speakerWanted);
          if (bySpeaker.length) {
            pool = bySpeaker;
            matched += 1;
          }
        }
        if (pool.length) {
          item = pool.indexOf(hit.item) >= 0 && matched === 0 ? hit.item : pool[0];
          if (matched) score = Math.min(0.97, score + 0.05 * matched);
        }
      }

      const c = contentOf(item);
      if (typeof c.confidence === "number" && c.confidence > 0) {
        score = (score + c.confidence) / 2;
      }

      const scenes = scenesOf(item);
      const needScene = scenes.length > 1 && !sceneWanted && splitLines(text).length === 1;

      return {
        ok: true,
        item,
        confidence: Math.round(score * 100) / 100,
        how: hit.how,
        needScene,
        scenes,
        lines: splitLines(text).length,
        speakers: speakerCount(text),
      };
    });
  }

  /* 词卡：某一天该看哪个词。按日期取模，同一天任何人看到的都一样 */
  function dayIndex(date) {
    const d = date || new Date();
    return Math.floor(
      Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000
    );
  }

  function wordPool() {
    const seen = new Set();
    const translated = [];
    const rest = [];
    DECODE_ALL.forEach((d) => {
      const k = keyOf(d).trim();
      if (!k || seen.has(k)) return;
      /* 至少要有一条带讲解的，否则背面是空的 */
      if (!d.content || !(d.content.en || d.content.zh)) return;
      seen.add(k);
      /* 有当前讲解语言完整版本的词排前面：词卡首批九张先拿完整译文，
         免得英文界面里先撞上只带中文讲解的词条 */
      if (d.content[teachLang]) translated.push(k);
      else rest.push(k);
    });
    return translated.concat(rest);
  }

  function wordOfDay(offset) {
    const pool = wordPool();
    if (!pool.length) return null;
    const idx = ((dayIndex() + (offset || 0)) % pool.length + pool.length) % pool.length;
    const word = pool[idx];
    const items = DECODE_ALL.filter((d) => keyOf(d).trim() === word);
    if (!items.length) return null;
    return { word, item: items[0], items };
  }

  /* 词卡方案 A：一次九张。当天九张按日期轮转，Another nine 往后挪一批；
     从词库点「复习」进来（startWord）时把那一条排第一张 */
  function wordBatch(offset, size, startWord) {
    const pool = wordPool();
    if (!pool.length) return { list: [], total: 0 };
    const n = Math.min(size || 9, pool.length);
    let start = 0;
    let list = [];
    const pushWord = (word, i) => {
      const items = DECODE_ALL.filter((d) => keyOf(d).trim() === word);
      if (items.length) list.push({ word, item: items[0], items, no: i + 1 });
    };
    if (startWord) {
      const at = pool.indexOf(String(startWord).trim());
      start = at >= 0 ? at : 0;
      if (at < 0) pushWord(startWord, 0);
      for (let i = 0; list.length < n && i < pool.length; i += 1) {
        const idx = (start + i) % pool.length;
        pushWord(pool[idx], idx);
      }
    } else {
      start = ((((offset || 0) * n) % pool.length) + pool.length) % pool.length;
      for (let i = 0; i < n; i += 1) {
        const idx = (start + i) % pool.length;
        pushWord(pool[idx], idx);
      }
    }
    return { list, total: pool.length, start };
  }

  return {
    decode, match, scenesOf, siblingsOf, candidatesOf, contentOf, keyOf, normalize,
    splitLines, speakerCount, wordOfDay, wordPool, wordBatch, wait,
  };
})();
