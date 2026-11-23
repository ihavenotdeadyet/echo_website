/* =========================================================
   Echo · 交互逻辑（多语言版）
   ---------------------------------------------------------
   纯原生 JS。界面词从 i18n.js 的 t() 取，教学内容从
   data.js 的 content[teachLang] 取，缺语言时自动回落英语。
   接真接口只需要改最下面的 askAI()。
   ========================================================= */

const $ = (sel) => document.querySelector(sel);

function esc(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* ---------------------------------------------------------
   一、把界面文案刷成当前语言
   --------------------------------------------------------- */
function applyI18n() {
  document.documentElement.lang = t("html.lang");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    el.textContent = t(key);
  });

  /* 含标签的文案（比如标题里的 <br>） */
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    el.innerHTML = t(el.dataset.i18nHtml);
  });

  document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPh);
  });
}

/* ---------------------------------------------------------
   一·五、首屏双语对照样本
   左侧永远是中文原句（不随语言变），右侧用当前教学语言讲解。
   换讲解语言时这一块会跟着变，是最直观的"多语言"演示。
   --------------------------------------------------------- */
/* 只取第一句：首屏要短，完整讲解留给解码结果卡片 */
function firstSentence(s) {
  if (!s) return "";
  const m = String(s).match(/^[^。！？.!?]*[。！？.!?]/);
  return (m ? m[0] : String(s)).trim();
}

function renderHeroDuo() {
  const item = DECODE[0];
  if (!item) return;
  const zh = item.content.zh || {};
  const c = item.content[teachLang] || item.content.en || item.content.zh || {};

  $("#heroZh").textContent = "「" + item.zh + "」";
  $("#heroPinyin").textContent = item.pinyin ? "“" + item.pinyin + "”" : "";
  $("#heroSurface").textContent = item.surface || "—";
  $("#heroIntent").textContent = firstSentence(zh.intent);
  /* c.literal 是"该教学语言下的字面翻译"；没写就回退到中文原字面，
     这样只翻译了 intent 的语言也不会露怯 */
  $("#heroSurfaceEn").textContent =
    c.literal || item.surface || firstSentence(c.intent);
  $("#heroIntentEn").textContent = firstSentence(c.intent);

  const label = (LANGS[teachLang] && LANGS[teachLang].label) || "English";
  $("#heroLangLabel").textContent = label.toUpperCase();

  /* 左栏恒为中文原文；讲解也用中文时两栏内容相同，收成单栏 */
  $("#heroDuo").classList.toggle("is-single", teachLang === "zh");
}

/* ---------------------------------------------------------
   二、标签切换
   --------------------------------------------------------- */
const tabs = document.querySelectorAll(".tab");
const views = document.querySelectorAll(".view");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t2) => {
      t2.classList.toggle("is-active", t2 === tab);
      /* 视觉上靠 class，读屏靠 aria-selected：两个都得写，否则读屏永远报"第 1 个页签" */
      t2.setAttribute("aria-selected", String(t2 === tab));
    });
    views.forEach((v) =>
      v.classList.toggle("is-active", v.id === "view-" + tab.dataset.view)
    );
    /* 把当前板块写到 body 上：CSS 靠它决定品牌区收不收起 */
    document.body.dataset.view = tab.dataset.view;
    try { history.replaceState(null, "", "#" + tab.dataset.view); } catch (e) {}
  });
});

function activateFromHash() {
  const name = location.hash.replace("#", "");
  const target = [...tabs].find((tb) => tb.dataset.view === name);
  if (target) target.click();
}

/* ---------------------------------------------------------
   三、场景解码
   --------------------------------------------------------- */const decodeInput = $("#decodeInput");
const decodeBtn = $("#decodeBtn");
const decodeResult = $("#decodeResult");

let lastItem = null;   /* 记住上一次结果，切换语言时重画 */
let lastRaw = "";
let lastOpts = null;   /* 连同"用户自己写的场景"一起记住，否则换语言就丢了 */

/* 所有出结果的地方都走这里：顺手记住状态，切语言时才能原样重画 */
function showResult(item, rawText, opts) {
  lastItem = item;
  lastRaw = rawText;
  lastOpts = opts || null;
  renderResult(item, rawText, opts);
}

/* 回到空状态：一句引导 + 一排示例。
   示例现在住在结果将要出现的位置，出结果时整块被替换掉，
   所以 chips 不能只在启动时建一次；lastItem 也要清掉，
   否则切界面语言时会把刚才那张卡又画回来 */
function showEmpty() {
  lastItem = null;
  lastRaw = "";
  lastOpts = null;
  decodeResult.className = "result is-empty";
  decodeResult.innerHTML =
    `<p class="empty-lead" data-i18n="decode.empty">${esc(t("decode.empty"))}</p>` +
    `<div class="chips" id="decodeChips" aria-label="Examples"></div>`;
  renderChips();
}

/* 示例按钮：显示中文原句，点一下直接解码。
   语料条目按核心词出（"行吧"），手写条目按整句出（"改天请你吃饭"），
   这样两种用法都留得住；同名只出现一次，最多 8 个免得挤成两行 */
function renderChips() {
  const box = $("#decodeChips");
  if (!box) return;
  const seen = new Set();
  DECODE_ALL.forEach((item) => {
    const label = item.scene ? keyOf(item) : item.zh;
    if (seen.has(label) || seen.size >= 8) return;
    seen.add(label);

    const chip = document.createElement("button");
    chip.className = "chip";
    chip.type = "button";
    chip.textContent = label;
    box.appendChild(chip);
  });
}

/* 结果卡片：左中右英双栏 */
/* 把原句里的目标短语标出来——学习者的难点通常只在那一两个词上 */
function markTarget(utterance, target) {
  if (!target) return esc(utterance);
  const i = String(utterance).indexOf(target);
  if (i < 0) return esc(utterance);
  return (
    esc(utterance.slice(0, i)) +
    '<span class="tgt">' +
    esc(target) +
    "</span>" +
    esc(utterance.slice(i + target.length))
  );
}

/* 归类的键：优先用提炼后的核心词。语料里 target 可能是整句
   （「不了不了，我喝不下了」），只有核心词才能把同一话术的条目聚到一起 */
function keyOf(item) {
  return item.core || item.target || item.zh;
}

/* 同一句话在不同场景下的其他条目，用来做"语境决定意思"的对照。
   只收带 scene 的（也就是语料条目）——手写条目是另一种用法而非另一个场景，
   混进来会让"换个场景"这句话变成假话 */
function siblingsOf(item) {
  if (!item.scene) return [];
  const key = keyOf(item);
  return DECODE_ALL.filter((d) => d !== item && d.scene && keyOf(d) === key);
}

/* 这个词在语料里出现过的所有场景。解码前要先问一句"在哪儿听到的"，
   候选就从这里来；只有一个场景时没必要问，直接出答案 */
function scenesFor(item) {
  const key = keyOf(item);
  if (!key) return [];
  return DECODE_ALL.filter((d) => d.scene && keyOf(d) === key);
}

/* 用户选"其他"自己描述场景时，用哪一条来讲解：
   优先手写条目（它们写的是这个词最普遍的读法），没有就取置信度最高的一条 */
function genericFor(item) {
  const key = keyOf(item);
  const plain = DECODE_ALL.find((d) => !d.scene && keyOf(d) === key);
  if (plain) return plain;

  const ranked = DECODE_ALL.filter((d) => keyOf(d) === key).sort(
    (a, b) => {
      const ca = a.content ? (a.content.en || a.content.zh || {}).confidence || 0 : 0;
      const cb = b.content ? (b.content.en || b.content.zh || {}).confidence || 0 : 0;
      return cb - ca;
    }
  );
  return ranked[0] || item;
}

function renderResult(item, rawText, opts) {
  opts = opts || {};
  const customScene = opts.customScene || "";
  const c = item.content
    ? item.content[teachLang] || item.content.en || item.content.zh || {}
    : {};
  const conf = typeof c.confidence === "number" ? c.confidence : 0.5;
  const confKey = conf >= 0.8 ? "conf.high" : conf >= 0.6 ? "conf.mid" : "conf.low";

  const replies = (c.replies || [])
    .map((r) => {
      const gloss = teachLang === "zh" ? "" : r[teachLang] || r.en || "";
      return (
        "<li>" +
        '<span class="rz">' + esc(r.zh) + "</span>" +
        (gloss ? '<span class="re">' + esc(gloss) + "</span>" : "") +
        "</li>"
      );
    })
    .join("");

  /* 语料条目带上文：上面一行小字交代场景、人物关系、说话人，下面引一句上文。
     目标短语可能出现在第一轮，这时没有上文，但场景和关系仍要显示。
     用户自己描述了场景（选了"其他"）时，就把他的描述放在这一格里，
     并说明下面给的是这个词的通用读法——不假装我们知道他那个场景的细节 */
  const ctxLine = item.context ? pick(item.context) : "";
  const ctxSpeaker = item.contextSpeaker
    ? pick(item.contextSpeaker)
    : pick(item.speaker) || "";
  let ctxHtml = "";

  if (customScene) {
    ctxHtml = `<div class="res-ctx is-custom">
         <div class="res-ctx-head">
           <span class="ctx-scene">${t("ask.yourScene")}</span>
         </div>
         <p class="ctx-line">“${esc(customScene)}”</p>
         <p class="ctx-note">${t("ask.customNote")}</p>
       </div>`;
  } else if (item.scene) {
    const sc = pick(item.scene) || t("result.scene");
    const rel = item.relation ? pick(item.relation) : "";
    /* 关系说明里已经点了说话人（「同宿舍室友」），就不再重复一遍「室友」；
       场景名和关系名撞了（都是「朋友」）也只留一个。
       V3 起语料里的 speaker 统一写成「我 / 对方」，这两个词本身就是代词、
       不含身份信息，有没有关系字段都不值得单独占一格——只跳掉这一类，
       旧数据或手写条目里的「室友」「领导」仍照常显示 */
    const showRel = rel && rel !== sc;
    const GENERIC_SPEAKER = /^(我|对方|you|they|them|the other person|あなた|相手)$/i;
    const showSpeaker =
      ctxSpeaker &&
      !GENERIC_SPEAKER.test(ctxSpeaker.trim()) &&
      ctxSpeaker !== sc &&
      !(showRel && rel.includes(ctxSpeaker));
    const bits = [`<span class="ctx-scene">${esc(sc)}</span>`];
    if (showRel) bits.push(`<span class="ctx-rel">${esc(rel)}</span>`);
    if (showSpeaker) bits.push(`<span class="ctx-speaker">${esc(ctxSpeaker)}</span>`);
    if (item.sourceId) bits.push(`<span class="ctx-src">${t("result.source")} · ${item.sourceId}</span>`);
    ctxHtml = `<div class="res-ctx">
         <div class="res-ctx-head">${bits.join("")}</div>
         ${ctxLine ? `<p class="ctx-line">${esc(ctxLine)}</p>` : ""}
       </div>`;
  }

  /* 同句异景：只在真的有别的场景时才出现。
     同一个场景名可能出现两次（「行吧」在宿舍既能是答应带饭、也能是接受查寝），
     重名的按出现顺序编号，否则两个一样的按钮点下去不知道会去哪 */
  const sibs = siblingsOf(item);
  const sibKey = (d) => pick(d.scene) || d.zh;
  const sceneTotal = {};
  sibs.forEach((d) => {
    const k = sibKey(d);
    sceneTotal[k] = (sceneTotal[k] || 0) + 1;
  });
  const sceneSeen = {};

  const sibsHtml = sibs.length
    ? `<div class="res-more">
         <span class="res-label">${t("result.others")}</span>
         <div class="more-list">${sibs
           .map((d) => {
             const k = sibKey(d);
             sceneSeen[k] = (sceneSeen[k] || 0) + 1;
             const label = sceneTotal[k] > 1 ? `${k} ${sceneSeen[k]}` : k;
             return `<button class="more-chip" type="button" data-sid="${esc(
               d.id
             )}">${esc(label)}</button>`;
           })
           .join("")}</div>
       </div>`
    : "";

  const utterance = item.zh || rawText;
  /* 拼音只标整句就是被解码的那个短词的情况。语料里很多条的整句是
     「周末又要查寝啊……行吧。」，这时候在整句底下挂一个 xing ba 会指错地方 */
  const stripPunct = (x) => String(x || "").replace(/[。！？…，、；：\s]/g, "");
  const showPinyin =
    !!item.pinyin && !!item.target && stripPunct(utterance) === stripPunct(item.target);

  decodeResult.classList.add("result");
  decodeResult.classList.remove("is-empty");
  decodeResult.innerHTML = `
    <div class="res-head">
      <span class="tag">${esc(c.emotion || "")}</span>
      <span class="conf">${t("result.conf")} · <b>${t(confKey)}</b></span>
    </div>
    ${ctxHtml}
    <div class="res-body">
      <div class="res-left">
        ${
          item.targetSpeaker === "other"
            ? /* 英文名与 said 之间要空格（They said），中日文不加（对方说 / 相手が言った） */
              `<div class="res-who">${esc(pick(item.speaker) || "")}${
                uiLang === "en" ? " " : ""
              }${t("result.said")}</div>`
            : ""
        }
        <div class="res-zh${utterance.length > 7 ? " is-long" : ""}">${markTarget(
    utterance,
    item.target
  )}</div>
        ${showPinyin ? `<span class="res-pinyin">${esc(item.pinyin)}</span>` : ""}
        <div class="res-surface-wrap">
          <div class="res-label">${t("result.literal")}</div>
          <p class="res-surface">${esc(c.literal || item.surface || "—")}</p>
        </div>
      </div>
      <div class="res-right">
        <div class="res-block">
          <div class="res-label">${t("result.intent")}</div>
          <p class="lead">${esc(c.intent || "")}</p>
        </div>
        ${
          c.relation
            ? `<div class="res-block">
          <div class="res-label">${t("result.relation")}</div>
          <p>${esc(c.relation)}</p>
        </div>`
            : ""
        }
        ${replies
          ? `<div class="res-block">
               <div class="res-label">${t("result.replies")}</div>
               <ul class="replies">${replies}</ul>
             </div>`
          : ""}
      </div>
    </div>
    ${sibsHtml}
    <div class="res-foot">
      <button class="res-again" type="button" data-act="again">
        <span class="ra-i" aria-hidden="true">↻</span>
        <span>${esc(t("decode.again"))}</span>
      </button>
    </div>`;

  /* 点"同一句，换个场景"直接换一条，不重新走匹配 */
  decodeResult.querySelectorAll(".more-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = DECODE_ALL.find((d) => d.id === btn.dataset.sid);
      if (!next) return;
      showResult(next, next.zh);
      revealResult();
    });
  });
}


/* 解码前的场景提问卡。
   同一个词在两段对话里意思不同时，先问一句"在哪儿听到的"，
   用户选完再按那个场景出卡片——这比直接给一种解释诚实，也顺带演示了
   "语境决定意思"。最后一项是"其他"，让用户用自己的话描述，不把人堵死在选项里。 */
function renderSceneAsk(item, scenes, rawText) {
  const word = keyOf(item);

  /* 提问卡不套结果卡的外框：否则 .ask 的 margin-top 会在框里留一条白带 */
  decodeResult.classList.remove("result", "is-empty");
  decodeResult.innerHTML = `
    <div class="ask">
      <div class="ask-head">
        <span class="ask-kicker">${t("ask.kicker")}</span>
        <span class="ask-word">${esc(word)}</span>
      </div>
      <h3 class="ask-title">${t("ask.title")}</h3>
      <p class="ask-sub">${t("ask.sub")}</p>
      <div class="ask-opts">
        ${scenes
          .map((d) => {
            /* 选项提示优先用上一轮台词；目标短语出现在第一轮时没有上文，
               就退而显示这句本身——否则两个「宿舍」选项长得一模一样 */
            const hint = pick(d.context) || d.zh || "";
            return `<button class="ask-opt" type="button" data-sid="${esc(d.id)}">
              <span class="ao-t">${esc(pick(d.scene) || t("result.scene"))}</span>
              <span class="ao-d">${esc(hint.length > 26 ? hint.slice(0, 26) + "…" : hint)}</span>
            </button>`;
          })
          .join("")}
        <button class="ask-opt is-other" type="button" data-other="1">
          <span class="ao-t">${t("ask.other")}</span>
          <span class="ao-d">${t("ask.otherHint")}</span>
        </button>
      </div>
      <div class="ask-custom" hidden>
        <input id="sceneInput" type="text" autocomplete="off" placeholder="${esc(
          t("ask.otherHint")
        )}" aria-label="${esc(t("ask.other"))}" />
        <button id="sceneGo" class="btn" type="button">${t("ask.go")}</button>
      </div>
      <!-- 示例现在藏在空状态里，点错一个就回不去了；这里留同一条退路 -->
      <div class="ask-foot">
        <button class="res-again" type="button" data-act="again">
          <span class="ra-i" aria-hidden="true">↻</span>
          <span>${esc(t("decode.again"))}</span>
        </button>
      </div>
    </div>`;

  const customBox = decodeResult.querySelector(".ask-custom");
  const sceneInput = decodeResult.querySelector("#sceneInput");

  decodeResult.querySelectorAll(".ask-opt").forEach((btn) => {
    btn.addEventListener("click", () => {
      /* "其他"：展开输入框，让用户用自己的话说这是什么场合 */
      if (btn.dataset.other) {
        customBox.hidden = false;
        decodeResult
          .querySelectorAll(".ask-opt")
          .forEach((b) => b.classList.toggle("is-picked", b === btn));
        sceneInput.focus();
        return;
      }

      const next = DECODE_ALL.find((d) => d.id === btn.dataset.sid);
      if (!next) return;
      showResult(next, rawText);
      revealResult();
    });
  });

  const submitCustom = () => {
    const desc = sceneInput.value.trim();
    if (!desc) {
      sceneInput.focus();
      return;
    }
    showResult(genericFor(item), rawText, { customScene: desc });
  };

  decodeResult
    .querySelector("#sceneGo")
    .addEventListener("click", submitCustom);
  sceneInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") submitCustom();
  });
}

/* 结果出现在视口外时，替用户滚过去。
   只在"点了按钮/词条"这种主动触发时调用；带 ?q= 直接进页面不滚 */
function revealResult() {
  const box = decodeResult.getBoundingClientRect();
  /* 吸顶栏高度不再写死 55：手机上页签栏有第二行（语言控件），会变成 86 */
  const tabsEl = document.querySelector(".tabs");
  const tabsH = tabsEl ? tabsEl.getBoundingClientRect().height : 55;
  /* 已经在视口里（且没有被吸顶页签压住）就不要动，免得输入框忽然被推走 */
  if (box.top > tabsH && box.top < window.innerHeight - 140) return;
  decodeResult.scrollIntoView({ behavior: "smooth", block: "start" });
}

async function runDecode(hint, opts) {
  const text = decodeInput.value.trim();
  if (!text) {
    decodeInput.focus();
    return;
  }
  const shouldReveal = !(opts && opts.silent);

  decodeBtn.disabled = true;
  decodeBtn.textContent = t("decode.loading");
  decodeResult.classList.remove("is-empty");
  decodeResult.classList.add("result");
  /* 骨架条而不是一行 "Reading it..."：它把结果卡的形状先占住，
     结果出来时页面不会跳，也让人看得出"在做什么" */
  decodeResult.innerHTML = `<div class="sk" role="status" aria-label="${esc(
    t("decode.loading")
  )}"><span></span><span></span><span></span></div>`;
  if (shouldReveal) revealResult();

  try {
    /* hint：外部指定了具体条目（带 ?q= 之类的场景），直接用它，不再猜 */
    const item = hint || (await askAI(text));
    const scenes = scenesFor(item);

    /* 有两段以上对话都在用这个说法，才值得先问场景；
       只有一种场景时问了也是白问，直接出卡片 */
    if (!hint && scenes.length > 1) {
      renderSceneAsk(item, scenes, text);
    } else {
      showResult(item, text);
    }
    if (shouldReveal) revealResult();
  } catch (err) {
    /* 出错也要留一条回去的路，否则用户只有一个红字，没法再试 */
    decodeResult.innerHTML = `<p class="result-empty">${t("decode.error")}${esc(
      err.message
    )}</p>
      <div class="res-foot">
        <button class="res-again" type="button" data-act="again">
          <span class="ra-i" aria-hidden="true">↻</span>
          <span>${esc(t("decode.again"))}</span>
        </button>
      </div>`;
  } finally {
    decodeBtn.disabled = false;
    decodeBtn.textContent = t("decode.button");
  }
}

/* 注意：这里要包一层箭头函数。直接写 runDecode 会把点击事件当参数传进去，
   hint 变成一个 MouseEvent，卡片就会渲染成空的 */
decodeBtn.addEventListener("click", () => runDecode());
decodeInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") runDecode();
});

/* chips 和「换个例子」都会随结果重建，委托绑在永远存在的 #decodeResult 上 */
decodeResult.addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (chip) {
    decodeInput.value = chip.textContent;
    /* 不把条目传进去，让流程和手打一样先问场景——
       同一个词的两个场景都值得看一眼，直接定死其中一个反而少了信息 */
    runDecode();
    return;
  }
  if (e.target.closest("[data-act='again']")) {
    showEmpty();
    decodeInput.value = "";
    decodeInput.focus();
  }
});

/* ---------------------------------------------------------
   四、每日词卡
   --------------------------------------------------------- */
const cardGrid = $("#cardGrid");
const cardRefresh = $("#cardRefresh");
const cardCount = $("#cardCount");

/* 一屏几张。词池远大于两批（9+9），刷新才不会撞到刚看过的词 */
const CARDS_PER_BATCH = 9;

/* 语料的 zh 常常带舞台说明（「（饭桌上，看着我和另一个人聊得火热）…」），
   直接贴在卡片上像旁白。去掉括号注释，过长再截断。 */
function tidyExample(text, max) {
  let s = String(text || "")
    .replace(/（[^）]*）/g, "")
    .replace(/\([^)]*\)/g, "")
    .replace(/\s+/g, " ")
    .trim();
  const limit = max || 56;
  if (s.length > limit) s = s.slice(0, limit - 1).trim() + "…";
  return s;
}

/* 把一条语料折成一张"轻卡"：正面核心词 + 一句原文，
   背面用字面/真实意图两栏解释。缺哪种语言就不生成哪一块，
   前端会三层回落（teachLang → en → zh）。 */
function cardFromCorpus(item) {
  const word = (item.core || item.target || "").trim();
  const card = {
    id: "corpus-" + item.id,
    word,
    pinyin: item.pinyin || "",
    /* 场景标签带进卡片正面右上角（「宿舍」「职场」），
       纯装饰性的定位信息，缺了也不影响卡片成立 */
    scene: item.scene || null,
    content: {},
    examples: [
      {
        zh: tidyExample(item.zh),
        en: (item.content.en || {}).literal || "",
        ja: (item.content.ja || {}).literal || "",
      },
    ],
  };
  ["zh", "en", "ja"].forEach((lang) => {
    const c = item.content[lang];
    if (!c) return;
    /* 语料里 127 条的中文 literal 存的是英文直译（"Sorry to trouble you…"），
       这批的 surface 也是英文，没有中文的"字面理解"可换。
       中文界面宁可少一栏，也不要把英文塞进中文卡片里。 */
    let trap = c.literal || "";
    if (lang === "zh" && !/[\u3400-\u9fff]/.test(trap)) {
      trap = /[\u3400-\u9fff]/.test(item.surface || "") ? item.surface : "";
    }
    card.content[lang] = { trap, real: c.intent || "" };
  });
  if (!card.content.zh) {
    card.content.zh = { trap: item.surface || "", real: "" };
  }
  return card;
}

/* 词池：手写 9 张排前面（内容最全），其余按核心词从语料补。
   同一个词只留一张——手写优先，语料里挑有英日讲解、有拼音的那条。 */
function buildCardPool() {
  const pool = [];
  const taken = new Set();

  WORDS.forEach((w) => {
    const key = (w.word || "").trim();
    if (!key || taken.has(key)) return;
    taken.add(key);
    pool.push(w);
  });

  const best = new Map();
  CORPUS.forEach((item) => {
    const key = (item.core || item.target || "").trim();
    if (!key || taken.has(key)) return;
    /* 语料里个别提炼词是半句话（「有道理但」），做卡标题不成立，跳过 */
    if (/[但而却]$/.test(key)) return;
    /* 有英文讲解的优先，其次有拼音的，都看不上再退回原句更有代表性的那条 */
    const score =
      (item.content && item.content.en ? 2 : 0) +
      (item.pinyin ? 1 : 0) +
      (item.content && item.content.ja ? 1 : 0);
    const prev = best.get(key);
    if (!prev || score > prev.score) best.set(key, { item, score });
  });

  best.forEach((v) => pool.push(cardFromCorpus(v.item)));
  return pool;
}

const CARD_POOL = buildCardPool();

/* 确定性伪随机：同一天首批固定，刷新时才换（不写存储） */
function mulberry32(a) {
  return function () {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function todaySeed() {
  const d = new Date();
  return d.getFullYear() * 372 + (d.getMonth() + 1) * 31 + d.getDate();
}

/* 抽一批：先剔掉不想要的词，再洗牌取前 n 个。
   洗牌而不是随机取下标，保证一批内部不会重复。 */
function pickBatch(pool, n, seed, exclude) {
  const rest = pool.filter((w) => !(exclude && exclude.has(w.word)));
  const rand = mulberry32(seed);
  for (let i = rest.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = rest[i];
    rest[i] = rest[j];
    rest[j] = tmp;
  }
  return rest.slice(0, n);
}

let cardBatch = pickBatch(CARD_POOL, CARDS_PER_BATCH, todaySeed(), null);

/* 卡片编号 = 它在整个词池里的序号，印在正面左上角。
   目的不是"好看"，是让「133 个词」变成可以感知的进度：
   041 / 133 比一句"共 133 个词"更像收藏册 */
const CARD_INDEX = new Map(CARD_POOL.map((w, i) => [w.word, i]));

function cardHTML(w, pos) {
  const c = w.content[teachLang] || w.content.en || w.content.zh || {};
  const ex = w.examples[0] || { zh: "", en: "" };
  const exEn = ex[teachLang] || ex.en;
  /* pos 是这一批里的第几张（0–8），只用来错开入场动画；
     编号取词池里的真实序号，换一批也不会变 */
  const idx = CARD_INDEX.has(w.word) ? CARD_INDEX.get(w.word) : pos;
  const no = String(idx + 1).padStart(3, "0");
  const scene = w.scene ? pick(w.scene) : "";

  return `
    <button class="word-card" type="button" style="--i:${pos || 0}">
      <!-- 倾斜层只负责 3D 姿态，翻面仍由 .word-inner 的 rotateY 管：
           两层分开，鼠标移动才不会把翻面动画搅成一团 -->
      <div class="w-tilt">
        <div class="word-inner">
          <div class="face face-front">
            <!-- 光泽放在正面的最底层：它只与纸底做 overlay 混合，
                 文字压在它上面才不会被一起提亮成灰字 -->
            <span class="w-glare" aria-hidden="true"></span>
            <div class="w-top">
              <span class="w-no">${no}</span>
              ${scene ? `<span class="w-scene">${esc(scene)}</span>` : ""}
            </div>
            <div class="w-mid">
              <div class="w-word${w.word.length > 7 ? " is-longer" : w.word.length > 5 ? " is-long" : ""}">${esc(w.word)}</div>
              <div class="w-pinyin">${esc(w.pinyin || "")}</div>
            </div>
            <div class="w-foot">
              ${
                ex.zh
                  ? `<div class="w-trap">
                       ${esc(ex.zh)}
                       ${teachLang !== "zh" && exEn ? `<span>${esc(exEn)}</span>` : ""}
                     </div>`
                  : ""
              }
              <div class="w-hint">${t("cards.flip")}</div>
            </div>
          </div>
          <div class="face face-back">
            ${
              c.trap
                ? `<div class="b-item">
                     <span class="b-label">${t("cards.trap")}</span><span class="b-text">${esc(c.trap)}</span>
                   </div>`
                : ""
            }
            ${
              c.real
                ? `<div class="b-item real">
                     <span class="b-label">${t("cards.real")}</span><span class="b-text">${esc(c.real)}</span>
                   </div>`
                : ""
            }
            <div class="b-item">
              <span class="b-label">${t("cards.examples")}</span>
              ${w.examples
                .map(
                  (e) =>
                    `<div class="b-ex">${esc(e.zh)}<span>${esc(
                      teachLang === "zh" ? "" : e[teachLang] || e.en
                    )}</span></div>`
                )
                .join("")}
            </div>
          </div>
        </div>
      </div>
    </button>`;
}

/* 画整批。语言切换后调用同一个函数即可重建 */
function buildCards() {
  if (!cardBatch.length) return;
  cardGrid.innerHTML = cardBatch.map((w, i) => cardHTML(w, i)).join("");
  if (cardCount) cardCount.textContent = CARD_POOL.length + " " + t("cards.words");
}

/* 翻面用委托：卡片会被刷新整块重建，绑在 #cardGrid 上才不会被连带清掉 */
cardGrid.addEventListener("click", (e) => {
  const card = e.target.closest(".word-card");
  if (card) card.classList.toggle("is-flipped");
});

/* ---- 卡片倾斜：借 Tilted Card 的物理，不引它的依赖 ----
   两处刻意的选择：

   1) 不用 CSS transition，改成自己算插值（每帧向目标靠近 16%）。
      transition 是"定时长逼近"：鼠标一停它就按曲线走完，手感是"弹一下"；
      插值是"按距离又按帧"逼近：动得越快跟得越紧、停下时慢慢收住，
      这就是 Tilted Card 里 smoothness 那一档的黏滞感。
      九宫格里来回划时差别最明显——transition 会一顿一顿，插值是连续追。

   2) 量矩形要量 .word-card，倾斜却发生在里面的 .w-tilt。
      若去量被 transform 过的元素，鼠标一动 rect 就跟着变，卡会自己追自己、
      越动越抖——分层之后 .word-card 的 rect 永远是稳的。

   幅度 12°、透视 800（见 CSS）、最大放大 1.06：取 Tilted Card 的默认档。
   之前那版 10° + 1.015 偏保守，看起来"知道有倾斜，但不像在动"。 */
const TILT_MAX = 12;
const TILT_LERP = 0.16;

/* target 是鼠标指到的姿态，cur 是这一帧真正画上去的姿态 */
const tiltTarget = { rx: 0, ry: 0, gx: 50, gy: 50, sc: 1 };
const tiltCur = { rx: 0, ry: 0, gx: 50, gy: 50, sc: 1 };

let tiltCard = null;
let tiltRaf = 0;

function tiltPaint(card, s) {
  card.style.setProperty("--rx", s.rx.toFixed(2) + "deg");
  card.style.setProperty("--ry", s.ry.toFixed(2) + "deg");
  card.style.setProperty("--gx", s.gx.toFixed(1) + "%");
  card.style.setProperty("--gy", s.gy.toFixed(1) + "%");
  card.style.setProperty("--tilt-scale", s.sc.toFixed(3));
}

function tiltTick() {
  tiltRaf = 0;
  let busy = false;
  for (const k in tiltTarget) {
    const d = tiltTarget[k] - tiltCur[k];
    if (Math.abs(d) > 0.008) {
      tiltCur[k] += d * TILT_LERP;
      busy = true;
    } else {
      tiltCur[k] = tiltTarget[k];
    }
  }
  if (tiltCard) tiltPaint(tiltCard, tiltCur);
  if (busy) tiltRaf = requestAnimationFrame(tiltTick);
  /* 完全归位后松手，别留一个常驻 rAF 空转 */
  else if (tiltCur.sc === 1 && tiltCur.rx === 0 && tiltCur.ry === 0) tiltCard = null;
}

function tiltKick() {
  if (!tiltRaf) tiltRaf = requestAnimationFrame(tiltTick);
}

cardGrid.addEventListener("pointermove", (e) => {
  /* 只认鼠标。触屏和手写笔划过不该把卡片掀起来。
     这里不用 (hover: hover) 媒体查询：外接鼠标的平板、可折叠屏、
     以及各种无头浏览器给这个查询的答案都跟直觉不一致，
     而 pointerType 是事件自带的，说一不二。 */
  if (e.pointerType !== "mouse") return;
  const card = e.target.closest(".word-card");
  if (!card) return;

  /* 换卡：上一张立刻归零。不归零它就会停在半倾斜的姿态上，
     九宫格里看起来像几张歪着没人管 */
  if (card !== tiltCard) {
    if (tiltCard) {
      tiltCur.rx = tiltCur.ry = 0;
      tiltCur.gx = tiltCur.gy = 50;
      tiltCur.sc = 1;
      tiltPaint(tiltCard, tiltCur);
    }
    tiltCard = card;
    tiltCur.rx = tiltTarget.rx = 0;
    tiltCur.ry = tiltTarget.ry = 0;
    tiltCur.sc = tiltTarget.sc = 1;
  }

  const r = card.getBoundingClientRect();
  if (!r.width) return;
  const px = (e.clientX - r.left) / r.width;   /* 0–1 */
  const py = (e.clientY - r.top) / r.height;

  /* 指针在左半，左边压下去（rotateY 取负），卡片就是朝指针倾的 */
  tiltTarget.ry = (px - 0.5) * 2 * TILT_MAX;
  tiltTarget.rx = (0.5 - py) * 2 * TILT_MAX;
  tiltTarget.gx = px * 100;
  tiltTarget.gy = py * 100;
  tiltTarget.sc = 1.06;
  tiltKick();
});

cardGrid.addEventListener("pointerout", (e) => {
  const card = e.target.closest(".word-card");
  if (!card) return;
  /* 从文字挪到内边距也会触发 pointerout；relatedTarget 还在卡里就不算离开 */
  if (e.relatedTarget && card.contains(e.relatedTarget)) return;
  if (card !== tiltCard) return;
  /* 这里故意不把 tiltCard 置空：留着它，插值才有对象可写，
     姿态才会慢慢收回正位而不是"啪"地定格 */
  tiltTarget.rx = 0;
  tiltTarget.ry = 0;
  tiltTarget.gx = 50;
  tiltTarget.gy = 50;
  tiltTarget.sc = 1;
  tiltKick();
});

/* ---- 换一批：从中间发牌（对应 Flex Carousel 的 intro: "deal"）----
   旧版是九张卡各自从下往上浮，观感是"刷新了一下"；
   这版让它们先从栅格中心叠着出来，再散到各自格子——才像"发牌"。

   位移按"卡心 → 栅格中心"逐张算，所以三列 / 两列 / 一列都成立，
   不必给每个断点各写一套 keyframes。
   远处那张卡少走一点（截到 170px）：不截的话边角要飞四百像素，
   看起来像被甩出去，而不是被摊开。
   歪的角度按左右分别给（中间那张不歪）：九张全正着叠在中心会糊成一团，
   各自歪一点才像手里摊开的牌。 */
function prepDeal() {
  const g = cardGrid.getBoundingClientRect();
  if (!g.width || !g.height) return;   /* 视图没显示时量出来全是 0 */

  const cx = g.left + g.width / 2;
  const cy = g.top + g.height / 2;
  /* 110 是"看得出来、又不打架"的上限：卡宽 230、列间距 20，
     走太远中途就会三张叠成一团，反而像排版坏了 */
  const CAP = 110;

  Array.from(cardGrid.children).forEach((card) => {
    const r = card.getBoundingClientRect();
    let dx = cx - (r.left + r.width / 2);
    let dy = cy - (r.top + r.height / 2);
    const dist = Math.hypot(dx, dy);
    if (dist > CAP) {
      dx = (dx / dist) * CAP;
      dy = (dy / dist) * CAP;
    }
    card.style.setProperty("--dx", dx.toFixed(1) + "px");
    card.style.setProperty("--dy", dy.toFixed(1) + "px");
    /* 中间那列不歪；左右两侧按方向歪，弧线才顺 */
    const rot = Math.abs(dx) < 8 ? 0 : dx < 0 ? -3.2 : 3.2;
    card.style.setProperty("--rot", rot.toFixed(1) + "deg");
  });
}

if (cardRefresh) {
  /* 动画跑完就把 class 摘掉：留着它等于让九张卡永远挂着一个已结束的
     animation（fill:both 会把 opacity/transform 钉在末帧），多一层合成、
     而且下次点刷新时"移掉再加速"这套重启动作容易被打断 */
  let swapTimer = 0;

  cardRefresh.addEventListener("click", () => {
    /* 排除当前这批的词，取下一批：9 张全部换新，不会出现刚看过的 */
    cardBatch = pickBatch(
      CARD_POOL,
      CARDS_PER_BATCH,
      (Date.now() & 0x7fffffff) || 1,
      new Set(cardBatch.map((w) => w.word))
    );
    buildCards();
    /* 先量好每张卡从哪儿飞来，再挂 class 启动动画 */
    prepDeal();
    /* 强制重排是必须的，否则连续点击时同名 class 不会重启动画 */
    cardGrid.classList.remove("is-dealt");
    void cardGrid.offsetWidth;
    cardGrid.classList.add("is-dealt");

    clearTimeout(swapTimer);
    swapTimer = setTimeout(() => cardGrid.classList.remove("is-dealt"), 1000);
  });
}

/* ---------------------------------------------------------
   五、角色扮演：五轮问卷
     一题一个情景，选完立刻给点评，五题走完结算总分。
     结构照 shadcn 的 Questionnaire（轮次 + 进度 + 选项卡 + 下一步），
     但没有引入任何依赖：这里的"问卷"就是一个数组加几个 div。
   --------------------------------------------------------- */
const roleplayBox = $("#roleplayBox");
const RP_TOTAL = ROLEPLAY.length;
let rpIndex = 0;

/* 每题选了第几个选项。换语言时整块要重画，靠它把已答状态还原——
   否则刚做满五题的人一切语言就被打回第一题 */
let rpPicks = [];

function pad2(n) {
  return String(n).padStart(2, "0");
}

function rpScore() {
  return rpPicks.reduce(
    (n, pickIdx, i) =>
      n + (pickIdx != null && ROLEPLAY[i].options[pickIdx].ok ? 1 : 0),
    0
  );
}

/* 进度轨：五段细线。答过的段变实，答错的段用红——它真的是"错误项"；
   当前这道留一道浅色，表示"正在这里" */
function rpTrackHTML(upto) {
  const ticks = ROLEPLAY.map((scene, i) => {
    const pickIdx = rpPicks[i];
    let cls = "is-todo";
    if (pickIdx != null) cls = scene.options[pickIdx].ok ? "is-ok" : "is-no";
    else if (i === upto) cls = "is-now";
    return `<i class="${cls}"></i>`;
  }).join("");
  const answered = rpPicks.filter((p) => p != null).length;

  return `<div class="rp-track" role="progressbar" aria-valuemin="0"
            aria-valuemax="${RP_TOTAL}" aria-valuenow="${answered}"
            aria-label="${esc(t("rp.stepUnit"))} ${answered} / ${RP_TOTAL}"
            style="--rp-total:${RP_TOTAL}">${ticks}</div>`;
}

/* 左上只写 "01 / 05"：情景名下一行就有（Scene 1 · Roommates），
   写成 "Scene 01 / 05" 会把同一件事说两遍，还占掉一截注意力 */
function rpHeadHTML(index) {
  return `<div class="rp-head">
      <span class="rp-step">${pad2(index + 1)} / ${pad2(RP_TOTAL)}</span>
      <span class="rp-score">${esc(t("rp.score"))} ${rpScore()}</span>
    </div>`;
}

function renderRoleplay(index) {
  /* 走完最后一题不是回到第一题，是进结算页 */
  if (index >= RP_TOTAL) {
    renderRpSummary();
    return;
  }

  const scene = ROLEPLAY[index];
  const label = pick(scene.label);
  const answered = rpPicks[index];

  roleplayBox.innerHTML = `
    <div class="rp">
      ${rpHeadHTML(index)}
      ${rpTrackHTML(index)}
      <div class="rp-label">${esc(label)}</div>
      <div class="rp-line">${esc(scene.line.zh)}</div>
      ${
        teachLang === "zh" || !pick(scene.line)
          ? ""
          : `<div class="rp-line-en">${esc(pick(scene.line))}</div>`
      }
      <div class="rp-sub">${t("rp.prompt")}</div>
      <div class="options"></div>
    </div>`;

  const optionsBox = roleplayBox.querySelector(".options");

  scene.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className = "option";
    btn.type = "button";
    btn.innerHTML =
      `<span class="oz">${esc(opt.zh)}</span>` +
      (teachLang === "zh"
        ? ""
        : `<span class="oe">${esc(opt[teachLang] || opt.en || "")}</span>`);
    btn.addEventListener("click", () => choose(i));
    optionsBox.appendChild(btn);
  });

  /* 这题已经答过（多半是刚切了语言）：直接回到锁定态 */
  if (answered != null) lockQuestion(answered);
}

function choose(pickIdx) {
  if (rpPicks[rpIndex] != null) return;
  rpPicks[rpIndex] = pickIdx;
  lockQuestion(pickIdx);

  /* 手机上一屏放不下点评：卡片顶部要是已经滚出视口，拉回到吸顶栏下方 */
  const rp = roleplayBox.querySelector(".rp");
  if (rp && rp.getBoundingClientRect().top < 0) {
    rp.scrollIntoView({ block: "start" });
  }
}

function lockQuestion(pickIdx) {
  const rp = roleplayBox.querySelector(".rp");
  if (!rp || rp.dataset.locked === "1") return;
  rp.dataset.locked = "1";

  const scene = ROLEPLAY[rpIndex];

  rp.querySelectorAll(".option").forEach((btn, i) => {
    btn.classList.add("is-locked");
    if (scene.options[i].ok) btn.classList.add("is-ok");
    else btn.classList.add("is-dim");
    if (i === pickIdx && !scene.options[i].ok) btn.classList.add("is-no");
  });

  /* 答完这一题，头部两处要跟着变：轮次后面的得分、进度轨的那一段 */
  const head = rp.querySelector(".rp-head");
  if (head) head.outerHTML = rpHeadHTML(rpIndex);
  const track = rp.querySelector(".rp-track");
  if (track) track.outerHTML = rpTrackHTML(-1);

  const opt = scene.options[pickIdx];
  const fb = document.createElement("div");
  fb.className = "feedback";
  fb.innerHTML =
    `<b>${opt.ok ? t("rp.good") : t("rp.bad")}</b>` + esc(pick(opt.note));
  rp.appendChild(fb);

  const actions = document.createElement("div");
  actions.className = "rp-actions";
  const next = document.createElement("button");
  next.className = "btn-ghost";
  next.type = "button";
  next.textContent =
    rpIndex < RP_TOTAL - 1 ? t("rp.next") : t("rp.seeResult");
  next.addEventListener("click", () => {
    rpIndex += 1;
    renderRoleplay(rpIndex);
    revealRp();
  });
  actions.appendChild(next);
  rp.appendChild(actions);
}

/* 换题后把卡片顶部送回吸顶栏下方；已经看得见就别动，免得页面自己乱跳 */
function revealRp() {
  const rp = roleplayBox.querySelector(".rp");
  if (!rp) return;
  const top = rp.getBoundingClientRect().top;
  if (top < 0 || top > window.innerHeight - 160) {
    rp.scrollIntoView({ block: "start" });
  }
}

function renderRpSummary() {
  const score = rpScore();
  const note =
    score === RP_TOTAL
      ? t("rp.doneTop")
      : score >= RP_TOTAL - 2
      ? t("rp.doneMid")
      : t("rp.doneLow");

  const rows = ROLEPLAY.map((scene, i) => {
    const pickIdx = rpPicks[i];
    const opt = pickIdx == null ? null : scene.options[pickIdx];
    const ok = !!opt && opt.ok;
    return `<li class="${ok ? "is-ok" : "is-no"}">
        <span class="rr-mark" aria-hidden="true">${ok ? "✓" : "✕"}</span>
        <span class="rr-body">
          <span class="rr-scene">${esc(pick(scene.label))}</span>
          <span class="rr-pick">${esc(opt ? opt.zh : "—")}</span>
        </span>
      </li>`;
  }).join("");

  roleplayBox.innerHTML = `
    <div class="rp rp-done">
      ${rpTrackHTML(-1)}
      <h3 class="rp-done-title">${t("rp.doneTitle")}</h3>
      <div class="rp-final">
        <div class="rp-final-num">${score}<span>/${RP_TOTAL}</span></div>
        <p class="rp-final-note">${esc(note)}</p>
      </div>
      <div class="rp-recap-h">${esc(t("rp.recap"))}</div>
      <ul class="rp-recap">${rows}</ul>
      <div class="rp-actions">
        <button class="btn" type="button" id="rpRestart">${esc(t("rp.again"))}</button>
      </div>
    </div>`;

  const again = roleplayBox.querySelector("#rpRestart");
  if (again) {
    again.addEventListener("click", () => {
      rpIndex = 0;
      rpPicks = [];
      renderRoleplay(0);
      revealRp();
    });
  }
}

/* ---------------------------------------------------------
   六、语言切换
     界面语言 = 页签栏右端的分段控件（三个按钮摊开，不用先展开）
     讲解语言 = 页脚的下拉（它是内容偏好，不是导航，放在页面底部合理）
   --------------------------------------------------------- */
const uiLangSeg = $("#uiLangSeg");

function buildLangSelects() {
  /* 只重画按钮，不碰 aria-pressed —— 由 syncLangSeg 统一写，
     这样键盘操作时焦点不会因为重建 DOM 掉回 body */
  if (uiLangSeg) {
    uiLangSeg.innerHTML = Object.keys(LANGS)
      .map(
        (k) =>
          `<button class="seg-btn" type="button" data-lang="${k}" aria-pressed="${k === uiLang}">${LANGS[k].label}</button>`
      )
      .join("");
  }
  buildTeachSelect();
}

/* 讲解语言的下拉：只列数据里真有讲解的语言（日文讲解目前只有 20 条有） */
function buildTeachSelect() {
  const teachSel = $("#teachLang");
  if (!teachSel) return;

  const avail = availableTeachLangs(ALL_ITEMS);
  if (!avail.includes(teachLang)) teachLang = avail[0] || "en";

  teachSel.innerHTML = avail
    .map(
      (k) =>
        `<option value="${k}"${k === teachLang ? " selected" : ""}>${
          LANGS[k].label
        }</option>`
    )
    .join("");
  teachSel.value = teachLang;
}

function syncLangSeg() {
  if (!uiLangSeg) return;
  uiLangSeg.querySelectorAll(".seg-btn").forEach((b) => {
    b.setAttribute("aria-pressed", String(b.dataset.lang === uiLang));
  });
}

/* 教学语言没有内容可选时，把下拉藏起来 */
function syncTeachVisibility() {
  const sel = $("#teachLang");
  const wrap = sel && sel.closest(".lang");
  if (wrap) wrap.style.display = availableTeachLangs(ALL_ITEMS).length > 1 ? "" : "none";
}

function rebuildAll() {
  applyI18n();
  renderHeroDuo();
  buildCards();
  renderRoleplay(rpIndex);
  if (lastItem) renderResult(lastItem, lastRaw, lastOpts);
  syncTeachVisibility();
}

function bindLangSelectors() {
  if (uiLangSeg) {
    uiLangSeg.addEventListener("click", (e) => {
      const btn = e.target.closest(".seg-btn");
      if (!btn || btn.dataset.lang === uiLang) return;

      /* 界面和讲解"原来是一条心"就让它继续一条心：
         换成日语界面的人，多半也想看日语讲解。
         但如果用户手动把两者分开了（界面英语 + 讲解日语），就别自作主张改讲解语言。 */
      const wasSynced = teachLang === uiLang;

      uiLang = btn.dataset.lang;
      lsSet("echo.uiLang", uiLang);

      if (wasSynced) {
        teachLang = uiLang;
        lsSet("echo.teachLang", teachLang);
      }

      syncLangSeg();
      buildTeachSelect();
      rebuildAll();
    });
  }

  const teachSel = $("#teachLang");
  if (teachSel) teachSel.addEventListener("change", (e) => {
    teachLang = e.target.value;
    lsSet("echo.teachLang", teachLang);
    rebuildAll();
  });
}

/* ---------------------------------------------------------
   七、接真接口：只需要改这一个函数
   返回的对象形状要跟 data.js 里的 DECODE 一致。
   --------------------------------------------------------- */
async function askAI(sentence) {
  await new Promise((r) => setTimeout(r, 450));

  const norm = (s) => String(s).replace(/[。！？，、；：\s~～!?.,;:]/g, "");
  const n = norm(sentence);

  /* 匹配顺序按"可信度"排，不是按数组顺序：
     1) 整句完全一致——最可靠，避免「改天请你吃饭」被「改天吧」抢走
     2) 输入正好是一个目标短语
     3) 互相包含，取更长的那个（长句里含短句时，长句更具体）
     4) 输入里含某个目标短语——兜底 */
  let hit = DECODE_ALL.find((d) => norm(d.zh) === n);

  if (!hit) hit = DECODE_ALL.find((d) => keyOf(d) && norm(keyOf(d)) === n);

  if (!hit) {
    const twoWay = DECODE_ALL.filter((d) => {
      const z = norm(d.zh);
      return z && (z.includes(n) || n.includes(z));
    }).sort((a, b) => norm(b.zh).length - norm(a.zh).length);
    hit = twoWay[0];
  }

  if (!hit) hit = DECODE_ALL.find((d) => keyOf(d) && n.includes(norm(keyOf(d))));

  if (hit) return hit;

  /* 词典里没有：给一个通用提示，不假装知道 */
  return {
    id: "unknown",
    zh: sentence,
    pinyin: "",
    surface: "",
    content: {
      en: {
        intent:
          "Not in the local dictionary yet. This is exactly where the model takes over: paste the whole exchange (A: … B: …) and it reads the context, then returns the same six fields.",
        relation: "",
        emotion: "Not covered",
        confidence: 0,
        replies: [],
      },
      zh: {
        intent: "这句还没有收录进本地词典。接上真模型后，把整段对话（A：… B：…）贴进来就能判断。",
        relation: "",
        emotion: "待判断",
        confidence: 0,
        replies: [],
      },
    },
  };

  /* 换成真接口时，把上面全部删掉，保留下面这段：
  const res = await fetch("https://你的接口地址/decode", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sentence, teachLang }),
  });
  if (!res.ok) throw new Error("HTTP " + res.status);
  return await res.json();
  */
}

/* ---------------------------------------------------------
   八、启动
   --------------------------------------------------------- */
function init() {
  applyI18n();
  renderHeroDuo();
  buildLangSelects();
  syncLangSeg();
  bindLangSelectors();

  /* 空状态里的示例（点击已由 #decodeResult 上的委托统一处理） */
  renderChips();

  buildCards();
  renderRoleplay(rpIndex);
  syncTeachVisibility();
  activateFromHash();
  /* 首屏也要写一次，否则 body 上没有 data-view，手机端示例块收不起来 */
  const activeTab = document.querySelector(".tab.is-active");
  if (activeTab) document.body.dataset.view = activeTab.dataset.view;

  /* index.html?q=行吧 直接带参解码（不滚屏，人家刚打开页面） */
  const q = new URLSearchParams(location.search).get("q");
  if (q) {
    decodeInput.value = q;
    runDecode(null, { silent: true });
  }
}

window.addEventListener("DOMContentLoaded", init);

