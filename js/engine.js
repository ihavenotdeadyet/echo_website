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

  /* ---- 真模型接口：服务器同源 /api/* ----
     服务器上 nginx 把 /api/ 反代到后端（Express，127.0.0.1:3000）。
     只在 http(s) 下、非离线演示、在线时调用；任何失败都返回 null，
     由调用方回落到本地语料 / 本地打分 / 本地语境，页面不会白屏。 */
  function apiAllowed() {
    if (typeof location === "undefined" || !location) return false;
    if (!/^https?:$/i.test(String(location.protocol || ""))) return false;
    if (typeof settings !== "undefined" && settings && settings.offline) return false;
    if (typeof navigator !== "undefined" && navigator && navigator.onLine === false) return false;
    if (typeof fetch !== "function") return false;
    return true;
  }

  function apiBase() {
    return String((typeof window !== "undefined" && window && window.ECHO_API_BASE) || "").replace(/\/+$/, "");
  }

  function apiLang() {
    return typeof teachLang !== "undefined" && teachLang ? teachLang : "zh";
  }

  /* 统一 POST：15 秒超时，非 200、解析失败、网络错误都 resolve(null) */
  function postJSON(path, body) {
    if (!apiAllowed()) return Promise.resolve(null);
    const url = apiBase() + path;
    const ctrl = typeof AbortController === "function" ? new AbortController() : null;
    const timer = setTimeout(function () {
      if (ctrl) {
        try { ctrl.abort(); } catch (e) {}
      }
    }, 15000);
    const opts = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body || {}),
    };
    if (ctrl) opts.signal = ctrl.signal;
    return fetch(url, opts)
      .then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      })
      .then(function (d) {
        clearTimeout(timer);
        return d && typeof d === "object" ? d : null;
      })
      .catch(function () {
        clearTimeout(timer);
        return null;
      });
  }

  /* 解析 /api/decode 的返回：前四项必填，其余为后端补的可选字段。
     可选字段缺了就是空，上层隐藏对应位置；置信度只接受 0–1 的数字 */
  function parseDecode(d, lang) {
    if (!d || typeof d !== "object") return null;
    const literal = String(d["字面"] || d.literal || "").trim();
    const intent = String(d["意图"] || d.intent || "").trim();
    const emotion = String(d["情绪"] || d.emotion || "").trim();
    const instead = String(d["替代"] || d.instead || d.replacement || "").trim();
    if (!literal && !intent && !emotion) return null;
    let confidence = null;
    const rawConf = d["置信度"] !== undefined ? d["置信度"] : d.confidence;
    if (typeof rawConf === "number" && isFinite(rawConf)) {
      confidence = rawConf > 1 && rawConf <= 100 ? rawConf / 100 : rawConf;
      confidence = Math.max(0, Math.min(1, confidence));
    }
    return {
      literal: literal,
      intent: intent,
      emotion: emotion,
      instead: instead,
      scene: String(d["场景"] || d.scene || "").trim(),
      relation: String(d["关系"] || d.relation || "").trim(),
      who: String(d["对象"] || d.who || "").trim(),
      confidence: confidence,
      note: String(d["说明"] || d.note || "").trim(),
      lang: lang || "",
      source: "api",
    };
  }

  /* 组装 /api/decode 请求体：原句 + 追问答案 + 引用上下文 + 讲解语言
     targetSpeaker 与 /api/context 同义（self / other）：这句话是「我说的」还是「对方说的」；
     用户答过 speaker 就用答案，没答过由 decode 用命中的语料条目兜底 */
  function decodeBody(input, text) {
    const src = input || {};
    const body = { text: text };
    if (src.scene) body.scene = String(src.scene);
    if (src.relation) body.relation = String(src.relation);
    if (src.who) body.who = String(src.who);
    const ts = src.targetSpeaker || src.speaker;
    if (ts === "self" || ts === "other") body.targetSpeaker = ts;
    let refs = [];
    if (src.refs && src.refs.length) {
      src.refs.forEach(function (r) {
        const s = typeof r === "string" ? r : r && r.text ? r.text : "";
        if (String(s).trim()) refs.push(String(s).trim());
      });
    } else if (src.refsText) {
      refs = String(src.refsText)
        .split(/\n+/)
        .map(function (s) { return s.trim(); })
        .filter(Boolean);
    }
    if (refs.length) body.refs = refs;
    body.lang = apiLang();
    return body;
  }

  function requestModel(input, text) {
    if (!apiAllowed()) return Promise.resolve(null);
    const body = decodeBody(input, text);
    return postJSON("/api/decode", body).then(function (d) {
      return parseDecode(d, body.lang);
    });
  }

  /**
   * 解码入口。
   * 命中本地语料：本地候选筛选 + 并发请求后端 /api/decode（带追问答案、targetSpeaker、引用、lang）；
   * 后端成功则三层与替代优先用后端结果，失败/超时/离线演示/file:// 静默回落本地语料。
   * 语料外句子：同样请求后端；后端返回可用结果时出一张 external 结果卡（原句当标题，
   * 场景/关系/对象/置信度/说明取后端可选字段）；后端不可用时返回 ok:false 出提示气泡。
   * @param {{text:string, scene?:string, relation?:string, speaker?:string, who?:string, refs?:Array, refsText?:string}} input
   */
  function localDecode(input, hit, text) {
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
      who: String((input && input.who) || "").trim(),
      needScene,
      scenes,
      lines: splitLines(text).length,
      speakers: speakerCount(text),
    };
  }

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
    /* 引用了别的会话：当前这句自己命中不了词典时，拿着引用内容一起找 */
    const hit = match(text) || (refsText ? match(refsText + "\n" + text) : null);
    if (!hit) {
      /* 语料外句子：不拦截，照样请求后端；后端可用就出结果卡，不可用才回落提示气泡 */
      const miss = { ok: false, item: fallbackItem(text), confidence: 0, how: "no-match" };
      return Promise.all([wait(420), requestModel(input, text)]).then(function (arr) {
        const ai = arr[1];
        if (!ai) return miss;
        const ext = fallbackItem(text);
        ext.id = "external";
        return {
          ok: true,
          external: true,
          item: ext,
          confidence: typeof ai.confidence === "number" ? ai.confidence : 0,
          how: "model",
          who: String((input && input.who) || ai.who || "").trim(),
          needScene: false,
          scenes: [],
          lines: splitLines(text).length,
          speakers: speakerCount(text),
          ai: ai,
          source: "api",
        };
      });
    }

    const local = localDecode(input, hit, text);
    /* 用户没答过 speaker 时，用筛出来的那条语料的 targetSpeaker 兜底（缺省按 self） */
    const reqInput = Object.assign({}, input || {});
    if (!reqInput.targetSpeaker && !reqInput.speaker && local.item) {
      reqInput.targetSpeaker = local.item.targetSpeaker === "other" ? "other" : "self";
    }
    return Promise.all([wait(420), requestModel(reqInput, text)]).then(function (arr) {
      const ai = arr[1];
      if (ai) {
        local.ai = ai;
        local.source = "api";
      } else {
        local.source = "local";
      }
      return local;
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

  /* ---- 复习卡：缺上下文的词生成前置语境 ----
     入参：item（语料条目）
     出参 Promise<{ ok, lead, line, generated }>
       lead  1–2 句前情（场景、关系、刚发生什么），不解释潜台词
       line  目标词所在的那句台词（去掉括号里的舞台说明）
     先请求后端 /api/context（{ word, zh, scene, relation, targetSpeaker, lang }）；
     后端不可用、超时、返回缺字段、离线演示或 file:// 时回落本地模板生成。 */
  function splitStage(zh) {
    const s = String(zh || "").trim();
    const m = s.match(/^[（(]([^）)]+)[）)]\s*([\s\S]+)$/);
    if (m) return { stage: m[1].trim(), line: m[2].trim() };
    return { stage: "", line: s };
  }

  function localGenerateContext(item) {
    if (!item) return Promise.resolve({ ok: false, lead: "", line: "" });
    const parsed = splitStage(item.zh);
    const sceneZh = (item.scene && item.scene.zh) || "";
    const relZh = (item.relation && item.relation.zh) || "";
    const self = item.targetSpeaker === "self";
    const place =
      { 线上: "线上聊天", 职场: "办公室里", 校园: "校园里", 家庭: "家里", 朋友: "朋友之间", 消费: "店里", 宿舍: "宿舍里" }[sceneZh] ||
      sceneZh;
    let lead = "";
    if (parsed.stage) {
      lead = parsed.stage.replace(/[。.!！?？,，;；]+$/, "") + "。";
    } else if (place && relZh) {
      lead = place + "，你们是" + relZh + "。";
    } else if (place) {
      lead = place + "。";
    } else {
      lead = "日常对话里。";
    }
    if (!parsed.stage && self) lead += "轮到你开口。";
    return Promise.resolve({ ok: true, lead: lead, line: parsed.line, generated: "local" });
  }

  function generateContext(item) {
    if (!item) return Promise.resolve({ ok: false, lead: "", line: "" });
    const parsed = splitStage(item.zh);
    const body = {
      word: String(keyOf(item) || "").trim(),
      zh: String(item.zh || "").trim(),
      scene: (item.scene && item.scene.zh) || "",
      relation: (item.relation && item.relation.zh) || "",
      targetSpeaker: item.targetSpeaker === "self" ? "self" : "other",
      lang: "zh",
    };
    return postJSON("/api/context", body).then(function (d) {
      if (!d || typeof d !== "object") return localGenerateContext(item);
      const lead = String(d.lead || "").trim();
      let line = String(d.line || "").trim();
      if (!lead) return localGenerateContext(item);
      if (!line) line = parsed.line;
      return { ok: true, lead: lead, line: line, generated: "api" };
    });
  }

  /* ---- 复习卡：回复打分 ----
     入参：{ word, userText, context, references:[{zh,en?,ja?}], needWord }
     出参 Promise<{ ok, score:1–5, usedWord, how, comment, recommended, source }>
     comment 可能是字符串（后端按 lang 返回）或按语言分键的对象，上层用 pick() 取；
     references 是这一题拿来比照的参考回复，第一条当推荐回复展示。
     先请求后端 /api/score；后端不可用、超时、返回缺字段、离线演示或 file:// 时
     回落本地模拟打分（localGradeReply）。 */
  function localGradeReply(src) {
    src = src || {};
    const word = String(src.word || "").trim();
    const wordNorm = normalize(word);
    const raw = String(src.userText || "").trim();
    const norm = normalize(raw);
    const han = raw.replace(/[^\u4e00-\u9fff]/g, "");
    const refs = (src.references || []).filter(function (r) {
      return r && r.zh;
    });
    const rec = refs[0] ? { zh: refs[0].zh, en: refs[0].en || "" } : null;
    const needWord = src.needWord !== false;
    const usedWord = !!wordNorm && norm.indexOf(wordNorm) >= 0;

    function bigrams(s) {
      const set = {};
      for (let i = 0; i + 1 < s.length; i += 1) set[s.slice(i, i + 2)] = true;
      return set;
    }
    const ub = bigrams(norm);
    let inter = 0;
    let ratio = 0;
    refs.forEach(function (r) {
      const rn = normalize(r.zh);
      const rb = bigrams(rn);
      const keys = Object.keys(rb);
      if (!keys.length) return;
      let n = 0;
      keys.forEach(function (k) {
        if (ub[k]) n += 1;
      });
      const rt = n / keys.length;
      if (rt > ratio) {
        ratio = rt;
        inter = n;
      }
    });

    const softers = ["请", "谢谢", "麻烦", "不好意思", "抱歉", "没关系", "辛苦", "可以", "好不好", "行吗", "好吗", "吧", "吗", "呢"];
    let soft = false;
    softers.forEach(function (k) {
      if (norm.indexOf(k) >= 0) soft = true;
    });

    const noZh = !/[\u4e00-\u9fff]/.test(raw);
    const short = han.length < 4;
    const tooLong = han.length > 45;

    let score = 1;
    if (!noZh) {
      if (needWord && usedWord) score += 2;
      if (ratio >= 0.8 && inter >= 2) score += 3;
      else if (ratio >= 0.4 && inter >= 2) score += 2;
      else if (inter >= 2) score += 1;
      else if (inter >= 1) score += 0.5;
      if (soft) score += 0.5;
      if (!short) score += 0.5;
      if (tooLong) score -= 0.5;
    }
    score = Math.max(1, Math.min(5, Math.round(score)));

    let comment;
    if (noZh) {
      comment = {
        en: "Write your reply in Chinese — one short sentence is enough.",
        zh: "用中文写一句回复，短短一句就够。",
      };
    } else if (score >= 5) {
      comment = {
        en: "Natural and well-judged — close to how a native speaker would put it.",
        zh: "自然又得体，和母语者的说法很接近。",
      };
    } else if (score === 4) {
      comment =
        needWord && usedWord
          ? {
              en: "You used 「" + word + "」 and it lands. Compare with the recommended reply to smooth the tone.",
              zh: "用上了「" + word + "」，意思也对，对照推荐回复把语气再磨顺一点。",
            }
          : {
              en: "A good reply. Check the recommended reply for a more idiomatic way to put it.",
              zh: "接得不错，看看推荐回复里更地道的说法。",
            };
    } else if (score === 3) {
      if (needWord && usedWord) {
        comment = {
          en: "「" + word + "」 is in there, but on its own it sounds a little flat. See how the recommended reply carries it.",
          zh: "用上了「" + word + "」，不过单说这一句有点干，看看推荐回复怎么把它接完整。",
        };
      } else if (needWord) {
        comment = {
          en: "It roughly fits, but it misses the word under review, 「" + word + "」, and the point of the line.",
          zh: "意思沾边，但没用上要复习的「" + word + "」，也没太接住对方的话。",
        };
      } else {
        comment = {
          en: "It sort of fits. The recommended reply picks up their line more directly.",
          zh: "意思沾边，推荐回复接对方那句更直接。",
        };
      }
    } else {
      comment = {
        en: "This doesn't really answer their line. See how the recommended reply takes it.",
        zh: "这句没太接住对方的话，看看推荐回复怎么回。",
      };
    }

    return wait(450).then(function () {
      return {
        ok: true,
        score: score,
        usedWord: usedWord,
        how: noZh ? "no-zh" : inter > 0 ? "overlap" : needWord && usedWord ? "word" : "free",
        comment: comment,
        recommended: rec,
        source: "local",
      };
    });
  }

  function gradeReply(input) {
    const src = input || {};
    const word = String(src.word || "").trim();
    const userText = String(src.userText || "").trim();
    if (!word || !userText) return localGradeReply(src);
    const refs = (src.references || [])
      .filter(function (r) { return r && r.zh; })
      .slice(0, 3)
      .map(function (r) {
        const o = { zh: String(r.zh) };
        if (r.en) o.en = String(r.en);
        if (r.ja) o.ja = String(r.ja);
        return o;
      });
    const body = {
      word: word,
      userText: userText,
      context: String(src.context || "").trim(),
      references: refs,
      needWord: src.needWord !== false,
      lang: apiLang(),
    };
    return postJSON("/api/score", body).then(function (d) {
      if (!d || typeof d !== "object") return localGradeReply(src);
      const rawScore = Number(d.score);
      if (!isFinite(rawScore)) return localGradeReply(src);
      const score = Math.round(rawScore);
      if (score < 1 || score > 5) return localGradeReply(src);
      let comment = d.comment;
      if (comment && typeof comment === "object") {
        comment = comment[body.lang] || comment.en || comment.zh || comment.ja || "";
      }
      comment = String(comment || "").trim();
      if (!comment) return localGradeReply(src);
      let rec = d.recommended;
      if (typeof rec === "string") rec = { zh: rec };
      if (!rec || typeof rec !== "object" || !rec.zh) {
        const first = refs[0];
        rec = first ? { zh: first.zh, en: first.en || "" } : null;
      }
      if (!rec || !rec.zh) return localGradeReply(src);
      const recommended = { zh: String(rec.zh) };
      ["en", "ja"].forEach(function (k) {
        if (rec[k]) recommended[k] = String(rec[k]);
      });
      const usedWord =
        typeof d.usedWord === "boolean"
          ? d.usedWord
          : normalize(userText).indexOf(normalize(word)) >= 0;
      return {
        ok: true,
        score: score,
        usedWord: usedWord,
        how: "model",
        comment: comment,
        recommended: recommended,
        source: "api",
      };
    });
  }

  return {
    decode, match, scenesOf, siblingsOf, candidatesOf, contentOf, keyOf, normalize,
    splitLines, speakerCount, wordOfDay, wordPool, wordBatch, wait, gradeReply, generateContext,
  };
})();
