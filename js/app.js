/* =========================================================
   Echo · 弦外之音 — 界面逻辑（奶油·墨绿版）
   ---------------------------------------------------------
   单文件、无框架。分工：
     engine.js  只负责"这句话是什么意思"
     app.js     只负责"怎么显示、点了发生什么"

   界面语言与讲解语言都在右上「设置」浮层里切（2026-12-14）：
     uiLang    菜单、按钮、说明文字（en / zh）
     teachLang 讲解、点评、例句（en / zh / ja）
   界面文案住在 i18n.js 的 UI 表，静态节点靠 data-i18n 取词，
   这里只处理运行时生成的那部分。被解码的中文原文永远是中文。
   ========================================================= */

const $ = (sel, root) => (root || document).querySelector(sel);
const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

function esc(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* ---------------- 小工具 ---------------- */
const uid = () => Math.random().toString(36).slice(2, 9);

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const v = JSON.parse(raw);
    return v == null ? fallback : v;
  } catch (e) {
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    /* 无痕模式写不进去也不影响当前会话 */
  }
}

/* ---- 轻提示：排队显示，不互相覆盖；可带一个动作（撤销） ----
   toast(msg) 与老用法一致；要动作就传第二项 { act, onAct, ms }。
   前一条淡出后再播下一条，避免两条文案叠在一起闪一下 */
const toastQueue = [];
let toastNow = null;
let toastTimer = null;
let toastGapTimer = null;

function toast(msg, opts) {
  opts = opts || {};
  const item = {
    msg: msg,
    act: opts.act || "",
    onAct: opts.onAct || null,
    ms: opts.ms || 1900,
  };
  /* 带动作（撤销）的提示要抢在普通提示前面：普通提示还挂在那的时候删了东西，
     不能先让用户看完一条过期的「已存进词库」，撤销得立刻能点 */
  if (item.onAct) {
    if (toastNow && toastNow.onAct) {
      toastQueue.push(item);
    } else {
      toastQueue.unshift(item);
      if (!toastNow) nextToast();
      else finishToast();
    }
    return;
  }
  toastQueue.push(item);
  if (!toastNow) nextToast();
}

function nextToast() {
  const el = $("#toast");
  if (!el) {
    toastQueue.length = 0;
    toastNow = null;
    return;
  }
  toastNow = toastQueue.shift() || null;
  if (!toastNow) {
    el.classList.remove("is-on");
    return;
  }
  const item = toastNow;
  el.innerHTML =
    '<span class="toast-msg">' + esc(item.msg) + "</span>" +
    (item.onAct ? '<button class="toast-act" type="button">' + esc(item.act) + "</button>" : "");
  el.classList.add("is-on");
  if (item.onAct) {
    const b = el.querySelector(".toast-act");
    if (b) {
      b.onclick = function () {
        const fn = item.onAct;
        item.onAct = null;
        finishToast();
        if (fn) fn();
      };
    }
  }
  clearTimeout(toastTimer);
  toastTimer = setTimeout(finishToast, item.ms);
}

function finishToast() {
  const el = $("#toast");
  if (!el || !toastNow) return;
  clearTimeout(toastTimer);
  el.classList.remove("is-on");
  clearTimeout(toastGapTimer);
  toastGapTimer = setTimeout(function () {
    toastNow = null;
    nextToast();
  }, 220);
}

/* 删除会话：直接删，底部给 5 秒「撤销」，点撤销把它放回原来的位置。
   删的正好是当前打开的那条时先回空白会话页，撤销时若人还在那页就重新打开 */
function deleteChatWithUndo(id) {
  const idx = state.chats.findIndex((c) => c.id === id);
  if (idx < 0) return;
  const removed = state.chats[idx];
  const wasOpen = state.chatId === id;
  state.chats.splice(idx, 1);
  saveChats();
  if (wasOpen) {
    state.chatId = null;
    if (location.hash === "#c/" + id) location.hash = "#new";
    else if (location.hash === "#new") showNewChat();
  } else {
    renderHistory();
  }
  toast(t("toast.deleted"), {
    act: t("toast.undo"),
    ms: 5000,
    onAct: function () {
      if (state.chats.some((c) => c.id === removed.id)) return;
      state.chats.splice(Math.min(idx, state.chats.length), 0, removed);
      saveChats();
      renderHistory();
      if (wasOpen && state.chatId === null && location.hash === "#new") {
        state.chatId = removed.id;
        location.hash = "#c/" + removed.id;
      }
    },
  });
}

/* 日期跟着界面语言走：中文用 12月14日，英文用 Dec 14 */
function dateLocale() {
  return uiLang === "zh" ? "zh-CN" : "en";
}

function shortDate(ts) {
  return new Date(ts).toLocaleDateString(dateLocale(), { month: "short", day: "numeric" });
}

function relTime(ts) {
  const d = Date.now() - ts;
  if (d < 60e3) return t("time.now");
  if (d < 36e5) return t("time.min", { n: Math.round(d / 6e4) });
  if (d < 864e5) return t("time.hour", { n: Math.round(d / 36e5) });
  if (d < 1728e5) return t("time.yesterday");
  return shortDate(ts);
}

/* 补零手写：padStart 是 ES2017，微信内置内核旧版本没有 */
function pad2(n) {
  return (n < 10 ? "0" : "") + n;
}

function todayKey(d) {
  const x = d || new Date();
  return x.getFullYear() + "-" + pad2(x.getMonth() + 1) + "-" + pad2(x.getDate());
}

function contentOf(item) {
  return EchoEngine.contentOf(item);
}

/* 一句讲解里第一句：卡片和列表只要一句，完整讲解留在详情 */
function firstSentence(s) {
  if (!s) return "";
  const m = String(s).match(/^[^。！？.!?]*[。！？.!?]/);
  return (m ? m[0] : String(s)).trim();
}

/* 语料的 zh 常带舞台说明（「（饭桌上…）」），卡片上要去掉 */
function tidy(text, max) {
  let s = String(text || "")
    .replace(/（[^）]*）/g, "")
    .replace(/\([^)]*\)/g, "")
    .replace(/\s+/g, " ")
    .trim();
  const limit = max || 60;
  if (s.length > limit) s = s.slice(0, limit - 1).trim() + "…";
  return s;
}

/* ---------------- 图标 ---------------- */
const ICON = {
  leaf: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21c0-6 0-9 0-12"/><path d="M12 12c0-3.6 2.4-6.4 6-7-.3 3.9-2.6 6.6-6 7z"/><path d="M12 16c-2.9-.4-5-2.4-5.6-5.4 2.9.4 5 2.6 5.6 5.4z"/></svg>`,
  me: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8.5" r="3.4"/><path d="M5 20c.7-3.4 3.7-5.2 7-5.2s6.3 1.8 7 5.2"/></svg>`,
  speak: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3l4-3.5v12l-4-3.5H4z"/><path d="M15.5 9a4 4 0 0 1 0 6"/></svg>`,
  flip: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 1 0-2.6 5.9"/><path d="M20 4v7h-7"/></svg>`,
  bookmark: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4h10a1 1 0 0 1 1 1v15l-6-4-6 4V5a1 1 0 0 1 1-1z"/></svg>`,
  trash: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"/></svg>`,
  bed: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-7h18v7"/><path d="M3 18h18"/><path d="M6 11V8h5v3"/><path d="M13 11V8h5v3"/></svg>`,
  cap: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 9 12 4.5 21.5 9 12 13.5z"/><path d="M6.5 11v4.2c0 .8 2.5 2.3 5.5 2.3s5.5-1.5 5.5-2.3V11"/></svg>`,
  cup: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h11v5a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5z"/><path d="M16 9h2.2a2.3 2.3 0 0 1 0 4.6H16"/><path d="M4 21h13"/></svg>`,
  star: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="m12 4 2.4 5 5.4.7-3.9 3.7 1 5.3-4.9-2.7-4.9 2.7 1-5.3L4.2 9.7 9.6 9z"/></svg>`,
  case: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7.5" width="18" height="12" rx="2"/><path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5"/><path d="M3 12.5h18"/></svg>`,
  doc: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5h7l5 5v12H6z"/><path d="M13 3.5v5h5"/><path d="M9 13h6M9 16.5h4"/></svg>`,
  shop: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5V19h16V9.5"/><path d="M3 9.5 5 4.5h14l2 5z"/><path d="M9.5 19v-5h5v5"/></svg>`,
  people: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="9" r="3"/><path d="M3.5 19c.6-3 2.9-4.6 5.5-4.6s4.9 1.6 5.5 4.6"/><circle cx="16.8" cy="9.6" r="2.4"/><path d="M15.4 14.6c2.4-.3 4.5 1.1 5.1 4.4"/></svg>`,
};

/* =========================================================
   状态与存储
   ========================================================= */
const K_CHATS = "echo.chats.v2";
const K_SAVED = "echo.saved.v1";
const K_STATS = "echo.stats.v1";

/* 设置面板的草稿：改动先落在草稿上，点「保存」才写回 uiLang / teachLang */
let draftUi = uiLang;
let draftTeach = teachLang;

const state = {
  chats: readJSON(K_CHATS, []),
  saved: readJSON(K_SAVED, []),
  stats: readJSON(K_STATS, { decodes: 0, practice: 0, days: [], lastPractice: null }),
  chatId: null,
  wordOffset: 0,
  wordFlipped: false,
  practice: null,
  filter: "all",
  query: "",
  /* 历史栏的「全部 / 收藏」筛选，只在本页有效 */
  histFilter: "all",
  /* 输入框上方已引用的片段（来自其他会话），发送时一起带进解码 */
  refs: [],
  /* 引用选择器：open 是否打开，chatId 为空表示还在选会话那一步 */
  clip: { open: false, chatId: null },
};

/* 当前会话的引用草稿：已有会话就存进 chat.refs（刷新不丢），空白会话页只在内存里 */
function syncRefsToChat() {
  const chat = currentChat();
  if (!chat) return;
  if (state.refs && state.refs.length) chat.refs = state.refs.slice();
  else delete chat.refs;
  saveChats();
}

function saveChats() {
  writeJSON(K_CHATS, state.chats);
}
function saveSaved() {
  writeJSON(K_SAVED, state.saved);
}
function saveStats() {
  writeJSON(K_STATS, state.stats);
}

/* 任何一次"用过"都记一天，用来算连续天数 */
function markDay() {
  const k = todayKey();
  if (!state.stats.days.includes(k)) {
    state.stats.days.push(k);
    state.stats.days = state.stats.days.slice(-90);
  }
  saveStats();
}

function streak() {
  const days = state.stats.days.slice().sort();
  if (!days.length) return 0;
  let n = 0;
  const d = new Date();
  for (;;) {
    const k = todayKey(d);
    if (days.includes(k)) {
      n += 1;
      d.setDate(d.getDate() - 1);
    } else if (n === 0) {
      /* 今天还没用过，从昨天往前数，仍算连续 */
      d.setDate(d.getDate() - 1);
      const y = todayKey(d);
      if (!days.includes(y)) return 0;
    } else {
      return n;
    }
  }
}

function currentChat() {
  return state.chats.find((c) => c.id === state.chatId) || null;
}

/* =========================================================
   路由：#home | #new | #c/<id> | #word | #practice | #practice/<id> | #practice/<id>/done | #words
   ========================================================= */
const VIEWS = ["decode", "word", "practice", "words"];

function setView(name) {
  VIEWS.forEach((v) => {
    const el = $("#view-" + v);
    if (el) el.classList.toggle("is-active", v === name);
  });
  $$(".nav-link").forEach((a) => {
    const on = a.dataset.nav === name;
    a.classList.toggle("is-active", on);
    if (on) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  document.body.dataset.view = name;
  /* 会话态只在解码页的会话里成立：从侧栏跳去词库/练习/词卡时清掉，
     否则顶栏还停在「返回+会话标题」、body 还锁着 overflow */
  if (name !== "decode") {
    document.body.classList.remove("chat-on");
    document.body.classList.remove("side-open");
  }
}

function route() {
  const raw = location.hash.replace(/^#/, "");
  const parts = raw.split("/").filter(Boolean);
  const head = parts[0] || "home";

  if (head === "home") {
    setView("decode");
    showHome();
    return;
  }
  if (head === "new") {
    /* 空白会话页：属于解码板块的一页，但有自己的地址，刷新也还在 */
    setView("decode");
    showNewChat();
    return;
  }
  if (head === "chats") {
    /* 顶栏「会话」入口：有历史就打开最近一条（侧栏即全部历史），没有就进空白会话页。
       用 replaceState 把 #chats 换成目标地址，返回键一步回首页，不会在 #chats 上打转 */
    const last = state.chats.slice().sort((a, b) => b.updated - a.updated)[0];
    const target = last ? "#c/" + last.id : "#new";
    try {
      history.replaceState(null, "", target);
      route();
    } catch (e) {
      location.hash = target;
    }
    return;
  }
  if (head === "c") {
    setView("decode");
    const chat = state.chats.find((c) => c.id === parts[1]);
    state.chatId = chat ? chat.id : null;
    showChat(chat);
    return;
  }
  if (head === "word") {
    setView("word");
    state.wordOverride = parts[1] ? decodeURIComponent(parts[1]) : "";
    if (!parts[1]) state.wordOffset = 0;
    renderWord();
    return;
  }
  if (head === "practice") {
    setView("practice");
    if (parts[1]) {
      const scene = sceneOf(parts[1]);
      if (!scene) {
        location.hash = "#practice";
        return;
      }
      if (parts[2] === "done" && state.practice && state.practice.id === scene.id) {
        renderRecap(scene);
      } else {
        renderArena(scene);
      }
    } else {
      renderPracticeIndex();
    }
    return;
  }
  if (head === "words") {
    setView("words");
    renderWords();
    return;
  }
  location.hash = "#home";
}

/* =========================================================
   一、首页
   ========================================================= */
const EXAMPLE_WORDS = ["行吧", "改天请你吃饭", "再说吧", "随便", "算了"];

function exampleItems() {
  const out = [];
  EXAMPLE_WORDS.forEach((w) => {
    const item = DECODE_ALL.find((d) => (d.core || d.target || d.zh) === w);
    if (item && !out.some((o) => o.word === w)) {
      out.push({ word: w, item });
    }
  });
  /* 语料里没有的示例词就跳过；不足三张时从词池里补齐 */
  if (out.length < 3) {
    for (const d of DECODE_ALL) {
      const w = (d.core || d.target || d.zh || "").trim();
      if (!w || out.some((o) => o.word === w)) continue;
      out.push({ word: w, item: d });
      if (out.length >= 3) break;
    }
  }
  return out.slice(0, 3);
}

function showHome() {
  state.chatId = null;
  const home = $("#homeScreen");
  const chat = $("#chatScreen");
  if (home) home.hidden = false;
  if (chat) chat.hidden = true;
  document.body.classList.remove("chat-on");
  document.body.classList.remove("side-open");
  state.refs = [];
  renderRefs();
  closeClip(false);

  renderResume();
  renderExamples();
  renderDoorWord();
  document.title = t("doc.title");
}

function renderResume() {
  const bar = $("#resumeBar");
  if (!bar) return;
  const chat = state.chats.slice().sort((a, b) => b.updated - a.updated)[0];
  if (!chat) {
    bar.hidden = true;
    return;
  }
  const lastRes = chat.messages.slice().reverse().find((m) => m.kind === "result");
  const item = lastRes ? DECODE_ALL.find((d) => d.id === lastRes.itemId) : null;
  const word = item ? EchoEngine.keyOf(item) : chat.title || "—";
  bar.hidden = false;
  $("#resumeWord").textContent = "「" + word + "」";
  $("#resumeMeta").textContent = t("resume.meta", { t: relTime(chat.updated) });
  $("#resumeBtn").onclick = () => {
    location.hash = "#c/" + chat.id;
  };
  $("#shareBtn").onclick = () => shareText(chatShareText(chat), t("toast.copied"));
}

function chatShareText(chat) {
  const lastRes = chat.messages.slice().reverse().find((m) => m.kind === "result");
  const item = lastRes ? DECODE_ALL.find((d) => d.id === lastRes.itemId) : null;
  if (!item) return "Echo · 「" + (chat.title || "") + "」";
  const c = contentOf(item);
  return "「" + item.zh + "」 — " + (c.intent || "") + "\n· Echo";
}

function shareText(text, okMsg) {
  const done = () => toast(okMsg || t("toast.copied"));
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done, () => toast(t("toast.copyFail")));
  } else {
    toast(t("toast.noCopy"));
  }
}

function renderExamples() {
  const box = $("#exGrid");
  if (!box) return;
  box.innerHTML = exampleItems()
    .map(({ word, item }) => {
      const c = contentOf(item);
      const gloss = tidy(c.literal || item.surface || firstSentence(c.intent), 56);
      return `<button class="ex-card" type="button" data-line="${esc(item.zh)}">
        <span class="ex-k">${esc(t("home.exK"))}</span>
        <span class="ex-word"><b>「${esc(word)}」</b><i>${esc(item.pinyin || "")}</i></span>
        <span class="ex-gloss">${esc(gloss)}</span>
      </button>`;
    })
    .join("");
}

function renderDoorWord() {
  const d = EchoEngine.wordOfDay(0);
  if (!d) return;
  const c = contentOf(d.item);
  const el = $("#doorWord");
  if (el) el.textContent = "「" + d.word + "」";
  const g = $("#doorWordGloss");
  if (g) g.textContent = tidy(c.literal || firstSentence(c.intent), 64);
}

/* =========================================================
   二、会话
   ========================================================= */
/* 空白会话页（#new）：不碰任何旧会话，发第一条消息时才真正落库 */
function showNewChat() {
  state.chatId = null;
  const home = $("#homeScreen");
  const box = $("#chatScreen");
  if (home) home.hidden = true;
  if (box) box.hidden = false;
  document.body.classList.add("chat-on");
  document.body.classList.remove("side-open");
  const histBtn = $("#chatHist");
  if (histBtn) histBtn.setAttribute("aria-expanded", "false");

  state.refs = [];
  renderRefs();
  closeClip(false);

  renderHistory();
  renderChatHead(null);
  renderEmptyThread();
  document.title = t("chat.newTitle") + " · Echo";
}

function renderEmptyThread() {
  const thread = $("#thread");
  if (!thread) return;
  thread.dataset.chatId = "";
  const picks = exampleItems();
  thread.innerHTML = `<div class="chat-empty">
      <div class="chat-empty-k">${esc(t("side.new"))}</div>
      <h2 class="chat-empty-t">${esc(t("new.lead"))}</h2>
      <p class="chat-empty-d">${esc(t("new.sub"))}</p>
      <div class="chat-empty-try">${esc(t("new.try"))}</div>
      <div class="chat-empty-chips">
        ${picks
          .map(
            (p) =>
              `<button class="chat-chip" type="button" data-sample="${esc(p.item.zh)}">${esc(p.word)}</button>`
          )
          .join("")}
      </div>
    </div>`;
  thread.scrollTop = 0;
}

function showChat(chat) {
  const home = $("#homeScreen");
  const box = $("#chatScreen");
  if (!chat) {
    location.hash = "#home";
    return;
  }
  if (home) home.hidden = true;
  if (box) box.hidden = false;
  document.body.classList.add("chat-on");
  document.body.classList.remove("side-open");
  const histBtn = $("#chatHist");
  if (histBtn) histBtn.setAttribute("aria-expanded", "false");

  /* 引用草稿跟着会话走：切到哪条会话就显示哪条会话没发出去的引用 */
  state.refs = (chat.refs || []).slice();
  renderRefs();
  closeClip(false);

  renderHistory();
  renderChatHead(chat);
  renderThread(chat);
  document.title = (chat.title || t("chat.newTitle")) + " · Echo";

  /* 从首页带进来的一句：先入队，再走一遍"提问 → 出结果" */
  if (chat.seed && !chat.messages.length && !chat.busy) {
    const seed = chat.seed;
    chat.seed = "";
    saveChats();
    handleUserText(chat, seed);
  }
}

function setHistFilter(f) {
  state.histFilter = f === "saved" ? "saved" : "all";
  renderHistory();
}

function toggleStar(id) {
  const c = state.chats.find((x) => x.id === id);
  if (!c) return;
  c.starred = !c.starred;
  saveChats();
  renderHistory();
}

function renderHistory() {
  const list = $("#histList");
  const count = $("#histCount");
  if (!list) return;
  const all = state.chats.slice().sort((a, b) => b.updated - a.updated);
  const savedOnly = state.histFilter === "saved";
  const chats = savedOnly ? all.filter((c) => c.starred) : all;
  if (count) count.textContent = String(chats.length);

  /* 顶部「全部 / 收藏」两个 tab 的高亮（语言切换后也靠这里对齐） */
  $$(".hist-tab").forEach((b) => {
    const on = b.dataset.hfilter === (savedOnly ? "saved" : "all");
    b.classList.toggle("is-on", on);
    b.setAttribute("aria-pressed", String(on));
  });

  if (!chats.length) {
    if (savedOnly && all.length) {
      list.innerHTML = `<div class="hist-empty">
        <p>${esc(t("hist.emptySaved"))}</p>
        <button class="btn btn-ghost btn-sm" type="button" data-hfilter="all">${esc(t("hist.emptySavedAct"))}</button>
      </div>`;
      return;
    }
    /* Empty 四件套里的主操作：说明为什么空，再给一句能点的下一步 */
    list.innerHTML = `<div class="hist-empty">
      <p>${esc(t("hist.empty"))}</p>
      <a class="btn btn-ghost btn-sm" href="#home">${esc(t("hist.emptyAct"))}</a>
    </div>`;
    return;
  }
  list.innerHTML = chats
    .map((c) => {
      const n = EchoEngine.splitLines((c.messages.find((m) => m.role === "me") || {}).text || "").length;
      const lines = n ? " · " + t(n > 1 ? "count.lines" : "count.line", { n }) : "";
      const starred = !!c.starred;
      const starTip = t(starred ? "hist.unstar" : "hist.star");
      const cname = c.title || t("chat.untitled");
      return `<div class="hist-row${c.id === state.chatId ? " is-active" : ""}">
        <button class="hist-item" type="button" data-chat="${c.id}">
          <span class="hist-main">
            <span class="hist-title">${esc(cname)}</span>
            <span class="hist-meta">${esc(relTime(c.updated))}${esc(lines)}</span>
          </span>
        </button>
        <button class="hist-star${starred ? " is-on" : ""}" type="button" data-star-chat="${c.id}" aria-pressed="${starred}" aria-label="${esc(starTip)}: ${esc(cname)}" title="${esc(starTip)}">${ICON.bookmark}</button>
        <button class="hist-del" type="button" data-del-chat="${c.id}" aria-label="${esc(t("hist.del"))}: ${esc(cname)}" title="${esc(t("hist.del"))}">${ICON.trash}</button>
      </div>`;
    })
    .join("");
}

/* ---- 引用其他会话的内容（输入框左边的回形针） ----
   先选会话，再选一句；输入框上方列出已引用的片段，发送时一起带进解码。
   最多 3 段，同一段不重复。选择器是模态，Esc / 遮罩 / × 关闭 */
function renderRefs() {
  const bar = $("#refBar");
  const k = $("#refBarK");
  const box = $("#refChips");
  if (!bar || !box) return;
  const refs = state.refs || [];
  if (!refs.length) {
    bar.hidden = true;
    box.innerHTML = "";
    return;
  }
  bar.hidden = false;
  if (k) k.textContent = t("refs.bar", { n: refs.length });
  box.innerHTML = refs
    .map(
      (r, i) =>
        `<span class="ref-chip" title="${esc(r.text)}">
          <span class="ref-chip-t">「${esc(tidy(r.text, 22))}」<i>${esc(t("refs.from", { t: tidy(r.chatTitle || t("chat.untitled"), 12) }))}</i></span>
          <button class="ref-chip-x" type="button" data-rm-ref="${i}" aria-label="${esc(t("refs.remove"))}" title="${esc(t("refs.remove"))}">×</button>
        </span>`
    )
    .join("");
}

function addRef(ref) {
  if (!state.refs) state.refs = [];
  if (state.refs.length >= 3) {
    toast(t("clip.max"));
    return false;
  }
  if (state.refs.some((r) => r.chatId === ref.chatId && r.text === ref.text)) {
    toast(t("clip.dup"));
    return false;
  }
  state.refs.push(ref);
  syncRefsToChat();
  renderRefs();
  return true;
}

function removeRefAt(i) {
  if (!state.refs || i < 0 || i >= state.refs.length) return;
  state.refs.splice(i, 1);
  syncRefsToChat();
  renderRefs();
}

function openClip() {
  const modal = $("#clipModal");
  if (!modal) return;
  state.clip = { open: true, chatId: null };
  modal.hidden = false;
  const clipBtn = $("#chatClip");
  if (clipBtn) clipBtn.setAttribute("aria-expanded", "true");
  renderClip();
  const close = $("#clipClose");
  if (close) {
    try {
      close.focus({ preventScroll: true });
    } catch (e) {
      close.focus();
    }
  }
}

function closeClip(focusBack) {
  const modal = $("#clipModal");
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  state.clip = { open: false, chatId: null };
  const clipBtn = $("#chatClip");
  if (clipBtn) {
    clipBtn.setAttribute("aria-expanded", "false");
    if (focusBack) clipBtn.focus();
  }
}

function renderClip() {
  const modal = $("#clipModal");
  if (!modal || modal.hidden) return;
  const body = $("#clipBody");
  const title = $("#clipTitle");
  const back = $("#clipBack");
  if (!body) return;
  const cur = currentChat();
  const curId = cur ? cur.id : "";
  const clipChatId = state.clip && state.clip.chatId;

  /* 第一步：列其他会话（当前这条不列，自己引用自己没意义） */
  if (!clipChatId) {
    if (title) title.textContent = t("clip.titleChats");
    if (back) back.hidden = true;
    const others = state.chats
      .filter((c) => c.id !== curId)
      .sort((a, b) => b.updated - a.updated);
    if (!others.length) {
      body.innerHTML = `<p class="clip-empty">${esc(t("clip.empty"))}</p>`;
      return;
    }
    body.innerHTML = others
      .map((c) => {
        const n = c.messages.filter((m) => m.role === "me" && (m.text || "").trim()).length;
        const meta = relTime(c.updated) + (n ? " · " + t(n > 1 ? "count.lines" : "count.line", { n }) : "");
        return `<button class="clip-item" type="button" data-clip-chat="${esc(c.id)}">
          <span class="clip-item-main">
            <span class="clip-item-t">${esc(c.title || t("chat.untitled"))}</span>
            <span class="clip-item-m">${esc(meta)}</span>
          </span>
          <span class="clip-item-go" aria-hidden="true">→</span>
        </button>`;
      })
      .join("");
    return;
  }

  /* 第二步：列这条会话里「我」发过的句子 */
  const chat = state.chats.find((c) => c.id === clipChatId);
  if (title) title.textContent = t("clip.titleLines");
  if (back) back.hidden = false;
  const lines = chat ? chat.messages.filter((m) => m.role === "me" && (m.text || "").trim()) : [];
  if (!lines.length) {
    body.innerHTML = `<p class="clip-empty">${esc(t("clip.emptyLines"))}</p>`;
    return;
  }
  body.innerHTML =
    `<div class="clip-from">${esc(t("refs.from", { t: tidy(chat.title || t("chat.untitled"), 22) }))}</div>` +
    lines
      .map((m, idx) => {
        const text = m.text.trim();
        const on = (state.refs || []).some((r) => r.chatId === clipChatId && r.text === text);
        return `<button class="clip-item${on ? " is-on" : ""}" type="button" data-clip-idx="${idx}" aria-pressed="${on}">
          <span class="clip-item-main">
            <span class="clip-item-t">「${esc(tidy(text, 46))}」</span>
          </span>
          <span class="clip-item-go" aria-hidden="true">${on ? "✓" : "+"}</span>
        </button>`;
      })
      .join("");
}

/* 会话标题与元信息都摆进固定顶栏（方案 A）；空白会话页显示占位标题 */
function renderChatHead(chat) {
  const title = $("#topChatTitle");
  const meta = $("#topChatMeta");
  const delBtn = $("#chatDelete");

  /* 空白会话页：没有可删的对象，头上也没有场景/置信度 */
  if (!chat) {
    if (title) title.textContent = t("chat.newTitle");
    if (meta) meta.textContent = t("chat.newMeta");
    if (delBtn) delBtn.hidden = true;
    return;
  }
  if (delBtn) delBtn.hidden = false;
  if (title) title.textContent = chat.title || t("chat.newTitle");

  const lastRes = chat.messages.slice().reverse().find((m) => m.kind === "result");
  const item = lastRes ? DECODE_ALL.find((d) => d.id === lastRes.itemId) : null;
  const bits = [];
  if (item && item.scene) bits.push(uiPick(item.scene));
  if (item && item.relation) bits.push(uiPick(item.relation));
  const nLines = EchoEngine.splitLines((chat.messages.find((m) => m.role === "me") || {}).text || "").length;
  if (nLines) bits.push(t(nLines > 1 ? "count.lines" : "count.line", { n: nLines }));
  if (lastRes && typeof lastRes.conf === "number" && lastRes.conf > 0) {
    bits.push(t("chat.confShort", { n: Math.round(lastRes.conf * 100) + "%" }));
  }
  if (meta) meta.textContent = bits.length ? bits.join(" · ") : t("chat.newMeta");
}

/* 离底部这么近就算「在底部」：新消息直接跟随，不弹按钮 */
const THREAD_STICK = 72;

function threadAtBottom(thread) {
  return thread.scrollHeight - thread.scrollTop - thread.clientHeight <= THREAD_STICK;
}

/* 消息流底部悬浮的「回到最新」：贴底时隐藏，翻上去才出现 */
function mountThreadBottom(thread) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "thread-bottom";
  btn.id = "threadBottom";
  btn.hidden = true;
  btn.innerHTML =
    '<span>' + esc(t("thread.latest")) + '</span>' +
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6" /></svg>';
  btn.addEventListener("click", () => {
    thread.scrollTop = thread.scrollHeight;
    updateThreadBottom(thread);
  });
  thread.appendChild(btn);
}

function updateThreadBottom(thread) {
  const btn = thread.querySelector("#threadBottom");
  if (!btn) return;
  btn.hidden = threadAtBottom(thread);
}

/* 滚动规则照 shadcn Message Scroller：
   1. 用户停在底部 → 新消息来了跟随到底；
   2. 用户翻上去看旧消息 → 保持原位，不把人拽回来，只亮出「回到最新」；
   3. 自己刚发了一句（opts.stick）→ 不管之前在哪都回到底部。
   换会话（chatId 变了）或第一次渲染也直接到底 */
function renderThread(chat, opts) {
  const thread = $("#thread");
  if (!thread) return;
  opts = opts || {};
  const sameChat = thread.dataset.chatId === chat.id && thread.children.length > 0;
  const keepView = sameChat && !opts.stick && !threadAtBottom(thread);
  const prevTop = thread.scrollTop;

  thread.innerHTML = `<div class="day-divider">${esc(shortDate(chat.created))}</div>`;
  chat.messages.forEach((m, i) => thread.insertAdjacentHTML("beforeend", messageHTML(m, i)));
  thread.dataset.chatId = chat.id;
  mountThreadBottom(thread);

  thread.scrollTop = keepView ? prevTop : thread.scrollHeight;
  updateThreadBottom(thread);
}

function messageHTML(m, i) {
  if (m.role === "me") {
    /* 这一句带了从别的会话引来的内容：气泡里先标出来 */
    const refs = (m.refs || []).length
      ? `<div class="me-refs">${m.refs
          .map((r) => `<span class="me-ref">「${esc(tidy(r.text, 24))}」</span>`)
          .join("")}</div>`
      : "";
    return `<div class="msg msg-me">
      <span class="msg-avatar" aria-hidden="true">${ICON.me}</span>
      <div class="bubble">${refs}${esc(m.text).replace(/\n/g, "<br>")}</div>
    </div>`;
  }
  if (m.kind === "ask") return askHTML(m, i);
  if (m.kind === "result") return resultHTML(m);
  /* 普通讲解气泡 */
  const bullets = (m.bullets || []).length
    ? `<ul>${m.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>`
    : "";
  return `<div class="msg">
    <span class="msg-avatar" aria-hidden="true">${ICON.leaf}</span>
    <div class="bubble">${m.lead ? `<p>${esc(m.lead)}</p>` : ""}${bullets}</div>
  </div>`;
}

/* ---------------- 连续追问 ----------------
   一句话常有多个候选（场景 / 关系 / 说话人不同）。按 场景 → 关系 → 说话人 的次序，
   只要这个词的候选里某个维度还有不止一种取值，就挨个问一遍，答完才出结果；
   每答一轮按对得上的答案筛一次候选（只用来选展示哪条和给选项，不用来提前收尾）。
   只有一个候选的句子、各维度取值都唯一的句子不追问。 */
const ASK_FIELDS = ["scene", "relation", "speaker"];
const ASK_FIELD_UI = {
  scene: { q: "ask.q", hint: "ask.hint", pick: "ask.pickPh", label: "ask.scene" },
  relation: { q: "ask.qRelation", hint: "ask.hintRelation", pick: "ask.pickPhRelation", label: "ask.relation" },
  speaker: { q: "ask.qSpeaker", hint: "ask.hintSpeaker", pick: "ask.pickPhSpeaker", label: "ask.speaker" },
};

function askValueOf(item, field) {
  if (field === "scene") return item.scene ? item.scene.zh : "";
  if (field === "relation") return item.relation ? item.relation.zh : "";
  if (field === "speaker") return item.targetSpeaker === "other" ? "other" : item.targetSpeaker === "self" ? "self" : "";
  return "";
}

function askLabelOf(value, field) {
  if (field === "speaker") return t(value === "other" ? "ask.speakerOther" : "ask.speakerSelf");
  const key = field === "relation" ? "relation" : "scene";
  const hit = DECODE_ALL.find((d) => d[key] && d[key].zh === value);
  return hit ? uiPick(hit[key]) : value;
}

/* 按已答的维度筛候选：某个维度只要候选里还有人符合就收窄，一个都对不上
   （用户写了语料里没有的答案）就忽略这一项，不把候选筛空 */
function filterCandidates(cands, asked) {
  asked = asked || {};
  let out = (cands || []).slice();
  ASK_FIELDS.forEach((field) => {
    const v = asked[field];
    if (!v) return;
    const hit = out.filter((d) => askValueOf(d, field) === v);
    if (hit.length) out = hit;
  });
  return out;
}

/* 下一个该问的维度：拿这个词的全部候选看哪个维度还有取值分歧，按次序取第一个。
   看的是全部候选而不是筛剩下的那几条——前面答完场景后候选即便只剩一条，
   关系和说话人是否要确认仍由这个词本身的可能用法决定 */
function nextAskField(cands, asked) {
  asked = asked || {};
  for (let i = 0; i < ASK_FIELDS.length; i += 1) {
    const field = ASK_FIELDS[i];
    if (asked[field]) continue;
    const vals = [];
    (cands || []).forEach((d) => {
      const v = askValueOf(d, field);
      if (v && vals.indexOf(v) < 0) vals.push(v);
    });
    if (vals.length > 1) return field;
  }
  return null;
}

/* 选项：场景与关系取当前候选里出现过的值；说话人固定给「我说的 / 对方说的」两项，
   用户按真实情况选，不必受语料收录了什么限制 */
function askOptionsOf(cands, field) {
  if (field === "speaker") {
    return [
      { value: "self", label: askLabelOf("self", "speaker") },
      { value: "other", label: askLabelOf("other", "speaker") },
    ];
  }
  const out = [];
  (cands || []).forEach((d) => {
    const v = askValueOf(d, field);
    if (!v || out.some((o) => o.value === v)) return;
    out.push({ value: v, label: askLabelOf(v, field) });
  });
  return out;
}

/* 旧会话里存下来的提问气泡只有 scenes，没有 options：按场景选项兜底 */
function askOptionsOfMessage(m) {
  if (m.options && m.options.length) return m.options;
  return (m.scenes || []).map((s) => ({ value: s.zh, label: uiPick(s) }));
}

/* 上一个已答维度的显示名，用在下一轮的开场句里 */
function lastAskedLabel(asked) {
  let label = "";
  ASK_FIELDS.forEach((f) => {
    if (asked && asked[f]) label = askLabelOf(asked[f], f);
  });
  return label;
}

function candidatesByWord(word) {
  const key = EchoEngine.normalize(word || "");
  if (!key) return [];
  return DECODE_ALL.filter((d) => EchoEngine.normalize(EchoEngine.keyOf(d)) === key);
}

function askHTML(m, i) {
  const field = m.step || "scene";
  const ui = ASK_FIELD_UI[field] || ASK_FIELD_UI.scene;

  /* 已经答过（或跳过）：气泡收成静态一行，重绘后也不会变回可点。
     选项答案按当前界面语言重新取名字，自填/跳过的文字按原样留着 */
  if (m.answer) {
    const ans = m.answer;
    const ansField = ans.field || field;
    const ansLabel =
      ans.free || ans.skipped
        ? ans.label || ans.value || ""
        : ans.value
          ? askLabelOf(ans.value, ansField)
          : ans.label || "";
    return `<div class="msg">
      <span class="msg-avatar" aria-hidden="true">${ICON.leaf}</span>
      <div class="bubble bubble-ask is-answered" data-mi="${i}">
        <p>${esc(m.lead || "")}</p>
        <p class="bubble-q">${esc(m.question || "")}</p>
        <div class="ask-done"><span class="ask-done-k">${esc(t((ASK_FIELD_UI[ansField] || ui).label))}</span><span class="ask-done-v">${esc(ansLabel)}</span></div>
      </div>
    </div>`;
  }

  const options = askOptionsOfMessage(m);
  const opts = options
    .map((o) => `<button class="ask-opt" type="button" role="option" aria-selected="false" data-value="${esc(o.value)}">${esc(o.label)}</button>`)
    .join("");
  const inputId = "ans-" + (i == null ? field : i);
  return `<div class="msg">
    <span class="msg-avatar" aria-hidden="true">${ICON.leaf}</span>
    <div class="bubble bubble-ask" data-mi="${i}" data-step="${esc(field)}" data-item="${esc(m.itemId || "")}" data-word="${esc(m.word || "")}">
      <p>${esc(m.lead || "")}</p>
      <p class="bubble-q">${esc(m.question || "")}</p>
      ${m.hint ? `<p class="bubble-hint">${esc(m.hint)}</p>` : ""}
      <div class="ask-pick">
        <button class="ask-pick-btn" type="button" data-act="scene-toggle" aria-haspopup="listbox" aria-expanded="false">
          <span class="ask-pick-val">${esc(t(ui.pick))}</span>
          <svg class="ask-pick-caret" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
        </button>
        <div class="ask-menu" role="listbox" aria-label="${esc(t(ui.label))}" hidden>${opts}</div>
      </div>
      <div class="ask-row">
        <label class="sr-only" for="${inputId}">${esc(t(ui.label))}</label>
        <input class="field field-input" id="${inputId}" type="text" placeholder="${esc(t("ask.orPh"))}" />
        <button class="btn btn-primary btn-sm" type="button" data-act="ask-send">${esc(t("ask.send"))}</button>
      </div>
      <button class="skip-link" type="button" data-act="ask-skip">${esc(t("ask.skip"))}</button>
    </div>
  </div>`;
}

/* ---- 结果卡 ---- */
function resultHTML(m) {
  const item = DECODE_ALL.find((d) => d.id === m.itemId);
  if (!item) return "";
  const c = contentOf(item);
  const word = EchoEngine.keyOf(item);
  const scene = item.scene ? uiPick(item.scene) : "";
  const relation = item.relation ? uiPick(item.relation) : "";
  const who = t(item.targetSpeaker === "other" ? "who.them" : "who.you");
  const conf = typeof m.conf === "number" ? Math.round(m.conf * 100) : 0;
  const reply = (c.replies || [])[0] || null;
  const saved = isSaved(word);

  return `<div class="result-card" data-item="${esc(item.id)}">
    <div class="res-head">
      <div>
        <div class="res-word">「${esc(word)}」<span class="res-pinyin">${esc(item.pinyin || "")}</span></div>
        <div class="res-fields">${esc(t("res.core", { w: word, who }))}</div>
      </div>
      <div class="res-conf" title="${esc(t("res.conf"))}">${conf}%</div>
    </div>
    <div class="res-chips">
      ${scene ? `<span class="pill">${esc(t("res.scene", { s: scene }))}</span>` : ""}
      ${relation ? `<span class="pill">${esc(t("res.relation", { r: relation }))}</span>` : ""}
      ${m.skipped ? `<span class="pill pill-ghost">${esc(t("res.twoReadings"))}</span>` : ""}
    </div>
    ${
      (m.refs || []).length
        ? `<div class="res-refs">
            <span class="res-refs-k">${esc(t("res.refsK"))}</span>
            ${m.refs
              .map(
                (r) =>
                  `<span class="res-ref-chip">「${esc(tidy(r.text, 24))}」<i>${esc(t("refs.from", { t: tidy(r.chatTitle || "", 12) }))}</i></span>`
              )
              .join("")}
          </div>`
        : ""
    }
    <div class="res-layers">
      <div class="layer"><span class="layer-no">1</span><span class="layer-k">${esc(t("res.literal"))}</span><span class="layer-v">${esc(c.literal || "—")}</span></div>
      <div class="layer"><span class="layer-no">2</span><span class="layer-k">${esc(t("res.meant"))}</span><span class="layer-v">${esc(c.intent || "—")}</span></div>
      <div class="layer"><span class="layer-no">3</span><span class="layer-k">${esc(t("res.tone"))}</span><span class="layer-v">${esc(c.emotion || "—")}</span></div>
    </div>
    ${
      reply
        ? `<div class="instead">
            <div class="instead-k">${esc(t("res.instead"))}</div>
            <div class="instead-v">「${esc(reply.zh)}」<em>${esc(trOf(reply))}</em></div>
            <button class="speak-btn" type="button" data-act="speak" data-text="${esc(reply.zh)}">${ICON.speak} ${esc(t("res.sayIt"))}</button>
          </div>`
        : ""
    }
    <div class="evidence" hidden>
      <code>${esc(t("res.evidence", { id: item.id, how: m.how || "—", rel: relation || "—" }))}</code>
      <div style="margin-top:4px">${esc(firstSentence(c.relation) || t("res.noNote"))}</div>
    </div>
    <div class="res-foot">
      <button class="act" type="button" data-act="why">${esc(t("res.why"))}</button>
      <button class="act" type="button" data-act="follow">${esc(t("res.follow"))}</button>
      <button class="act${saved ? " is-on" : ""}" type="button" data-act="save">${esc(saved ? t("res.saved") : t("res.save"))}</button>
      <a class="btn btn-primary" href="${practiceHref(item)}">${esc(t("res.practise"))}</a>
    </div>
  </div>`;
}

function practiceHref(item) {
  const zh = item.scene ? item.scene.zh : "";
  const map = { 宿舍: "roommate", 职场: "supervisor", 饭局: "goodbye", 家庭: "goodbye", 朋友: "praise" };
  const id = map[zh];
  return id ? "#practice/" + id : "#practice";
}

/* ---- 发消息 ---- */
function pushMessage(chat, msg) {
  chat.messages.push(Object.assign({ at: Date.now() }, msg));
  chat.updated = Date.now();
  if (msg.role === "me" && !chat.title) chat.title = tidy(msg.text, 18);
  saveChats();
}

function handleUserText(chat, text, refs) {
  const clean = String(text || "").trim();
  if (!clean) return;
  const refsNow = refs && refs.length ? refs.slice() : [];

  pushMessage(
    chat,
    Object.assign({ role: "me", text: clean }, refsNow.length ? { refs: refsNow } : {})
  );
  state.stats.decodes += 1;
  markDay();
  renderHistory();
  renderChatHead(chat);
  renderThread(chat, { stick: true });

  /* 引用了别的会话：当前这句自己命中不了时，拿着引用内容一起找 */
  const refsText = refsNow.map((r) => r.text).join("\n");
  const hit = EchoEngine.match(clean) || (refsText ? EchoEngine.match(refsText + "\n" + clean) : null);
  if (!hit) {
    pushMessage(chat, {
      role: "ai",
      kind: "note",
      lead: t("note.unknown"),
      bullets: [t("note.unknown1"), t("note.unknown2")],
    });
    renderChatHead(chat);
    renderThread(chat);
    return;
  }

  const item = hit.item;
  const cands = EchoEngine.candidatesOf(item);
  const asked = {};
  /* 文本里已经写明了场景（「宿舍」「职场」…）就别再问一遍 */
  const scenes = EchoEngine.scenesOf(item);
  const implied = scenes.find((s) => s.zh && clean.indexOf(s.zh) >= 0);
  if (implied) asked.scene = implied.zh;
  return guideDecode(chat, cands, asked, false);
}

/* 连续追问的调度：这个词还有没问过、且候选里取值不唯一的维度就再问一轮，
   三个维度问完（或跳过）才出结果。
   cands 是这个词的全部候选；live 是按已答内容筛过的那部分，只用来出选项和挑条目 */
function guideDecode(chat, cands, asked, skipped) {
  asked = asked || {};
  cands = cands || [];
  const live = filterCandidates(cands, asked);
  const pool = live.length ? live : cands;
  const field = skipped || !cands.length ? null : nextAskField(cands, asked);
  if (field) {
    const word = EchoEngine.keyOf(cands[0]);
    const lastMe = chat.messages.slice().reverse().find((m) => m.role === "me") || { text: "" };
    const lines = EchoEngine.splitLines(lastMe.text).length;
    const speakers = EchoEngine.speakerCount(lastMe.text);
    const prev = lastAskedLabel(asked);
    const lead = prev
      ? t("ask.leadNext", { a: prev })
      : lines > 1
        ? t("ask.leadLines", { l: lines, s: speakers, w: word })
        : t("ask.leadShort", { w: word });
    const ui = ASK_FIELD_UI[field];
    pushMessage(chat, {
      role: "ai",
      kind: "ask",
      itemId: pool[0].id || "",
      word,
      step: field,
      asked: Object.assign({}, asked),
      options: askOptionsOf(pool, field),
      lead,
      question: t(ui.q),
      hint: t(ui.hint),
    });
    renderChatHead(chat);
    renderThread(chat);
    return;
  }
  produceResult(chat, {
    itemId: (pool[0] || cands[0] || {}).id || "",
    scene: asked.scene || "",
    relation: asked.relation || "",
    speaker: asked.speaker || "",
    skipped: !!skipped,
  });
}

function produceResult(chat, opts) {
  opts = opts || {};
  if (chat.busy) return Promise.resolve();
  chat.busy = true;
  /* 以最后一条「我」的消息为准：多轮对话里每句各自一次解码；
     它带的引用（refs）也是这一次解码的上下文 */
  const lastMe = chat.messages.slice().reverse().find((m) => m.role === "me") || {};
  const seed = lastMe.text || "";
  const refs = lastMe.refs || [];
  const refsText = refs.map((r) => r.text).join("\n");
  return EchoEngine.decode({
    text: seed,
    scene: opts.scene || "",
    relation: opts.relation || "",
    speaker: opts.speaker || "",
    refsText: refsText,
  }).then(function (res) {
    const item = res.ok ? res.item : DECODE_ALL.find((d) => d.id === opts.itemId) || res.item;
    const conf = opts.skipped ? Math.min(res.confidence || 0.5, 0.5) : res.confidence;
    pushMessage(
      chat,
      Object.assign(
        {
          role: "ai",
          kind: "result",
          itemId: item.id,
          conf,
          how: res.how,
          skipped: !!opts.skipped,
        },
        refs.length ? { refs: refs.slice() } : {}
      )
    );
    chat.busy = false;
    renderChatHead(chat);
    renderThread(chat);
    markDay();
  }, function (err) {
    /* 解码抛错也要放开 busy，否则这个会话再也发不出下一句 */
    chat.busy = false;
    if (window.console && console.error) console.error("[Echo] decode failed:", err);
    renderThread(chat);
  });
}

/* 取提问气泡对应的那条消息（靠 data-mi 索引对回 chat.messages） */
function askBubbleMeta(bubble) {
  const chat = currentChat();
  if (!chat || !bubble) return null;
  const m = chat.messages[Number(bubble.dataset.mi)];
  if (!m || m.kind !== "ask") return null;
  return { chat, m };
}

/* 提问气泡交卷：把这一轮的回答并进已答维度，接着追问下一轮或出结果。
   选项点选后点 Send、输入框回车都走这里；free = 回答是用户自己写的文字 */
function submitAskAnswer(bubble, value, free) {
  const meta = askBubbleMeta(bubble);
  if (!meta) return;
  const { chat, m } = meta;
  if (chat.busy || m.answer) return;
  const field = m.step || "scene";
  const raw = String(value == null ? "" : value).trim();
  if (!raw) return;
  const asked = Object.assign({}, m.asked || {});

  /* 自己写的关系 / 说话人，可能正好就是某个选项的文字 */
  const opts = askOptionsOfMessage(m);
  const typedHit = free ? opts.find((o) => o.value === raw || o.label === raw) : null;
  let matched = true;
  let label = "";
  if (typedHit) {
    asked[field] = typedHit.value;
    label = typedHit.label;
  } else if (free) {
    matched = false;
    asked[field] = raw;
    label = raw;
  } else {
    asked[field] = raw;
    label = askLabelOf(raw, field);
  }

  m.answer = { field: field, value: asked[field], label: label, free: !matched };
  saveChats();
  renderThread(chat);

  const cands = candidatesByWord(m.word || "");
  /* 这个词查无候选（旧数据）：按这条提问记下的条目直接出结果；
     其余情况继续问下一个维度，自填的答案筛不动候选也不提前收尾 */
  if (!cands.length) {
    produceResult(chat, {
      itemId: m.itemId,
      scene: asked.scene || "",
      relation: asked.relation || "",
      speaker: asked.speaker || "",
      skipped: false,
    });
    return;
  }
  guideDecode(chat, cands, asked, false);
}

/* ---- 会话里的点击（事件委托：结果卡和提问气泡都会重建） ---- */
function bindThread() {
  const thread = $("#thread");
  if (!thread) return;

  /* 滚动时只管「回到最新」按钮的显隐；不抢用户的滚动位置 */
  thread.addEventListener("scroll", () => updateThreadBottom(thread));
  window.addEventListener("resize", () => updateThreadBottom(thread));

  thread.addEventListener("click", (e) => {
    /* 空白会话页的示例句：点一下直接开聊 */
    const sample = e.target.closest("[data-sample]");
    if (sample) {
      sendChatText(sample.dataset.sample);
      return;
    }

    /* 问场景的自定义下拉：点按钮展开/收起列表 */
    const toggle = e.target.closest('[data-act="scene-toggle"]');
    if (toggle && !toggle.disabled) {
      const pickBox = toggle.closest(".ask-pick");
      const menu = pickBox.querySelector(".ask-menu");
      const open = menu.hidden;
      menu.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      pickBox.classList.toggle("is-open", open);
      /* 手机窄屏里 thread 可视高度有限：展开后把列表滚进视野 */
      if (open && menu.scrollIntoView) {
        try {
          menu.scrollIntoView({ block: "nearest" });
        } catch (e) {
          menu.scrollIntoView(false);
        }
      }
      return;
    }

    /* 选项卡：单选，选完自动收起并把选项名写回按钮；点 Send 才交卷 */
    const option = e.target.closest(".ask-opt");
    if (option && !option.disabled) {
      const bubble = option.closest(".bubble");
      const pickBox = option.closest(".ask-pick");
      const menu = pickBox.querySelector(".ask-menu");
      const tgl = pickBox.querySelector(".ask-pick-btn");
      bubble.querySelectorAll(".ask-opt").forEach((b) => {
        const sel = b === option;
        b.classList.toggle("is-on", sel);
        b.setAttribute("aria-selected", sel ? "true" : "false");
      });
      const box = bubble.querySelector(".field-input");
      if (box) box.value = "";
      const label = pickBox.querySelector(".ask-pick-val");
      if (label) label.textContent = option.textContent;
      tgl.classList.add("has-val");
      tgl.setAttribute("aria-expanded", "false");
      menu.hidden = true;
      pickBox.classList.remove("is-open");
      return;
    }

    const btn = e.target.closest("[data-act]");
    if (btn) {
      const act = btn.dataset.act;
      const chat = currentChat();
      if (!chat) return;

      if (act === "ask-send") {
        const bubble = btn.closest(".bubble");
        const picked = bubble.querySelector(".ask-opt.is-on");
        const inp = bubble.querySelector(".field-input");
        const typed = ((inp && inp.value) || "").trim();
        if (!typed && !picked) {
          toast(t("ask.needAnswer"));
          if (inp) inp.focus();
          return;
        }
        if (typed) submitAskAnswer(bubble, typed, true);
        else submitAskAnswer(bubble, picked.dataset.value, false);
        return;
      }

      if (act === "ask-skip") {
        const meta = askBubbleMeta(btn.closest(".bubble"));
        if (!meta) return;
        const m = meta.m;
        if (chat.busy || m.answer) return;
        m.answer = { field: m.step || "scene", value: "", label: t("ask.skippedLabel"), skipped: true };
        saveChats();
        renderThread(chat);
        const asked = m.asked || {};
        produceResult(chat, {
          itemId: m.itemId,
          scene: asked.scene || "",
          relation: asked.relation || "",
          speaker: asked.speaker || "",
          skipped: true,
        });
        return;
      }

      if (act === "why") {
        const card = btn.closest(".result-card");
        const ev = card.querySelector(".evidence");
        if (ev) {
          ev.hidden = !ev.hidden;
          btn.classList.toggle("is-on", !ev.hidden);
        }
        return;
      }

      if (act === "follow") {
        const card = btn.closest(".result-card");
        const item = DECODE_ALL.find((d) => d.id === card.dataset.item);
        if (!item) return;
        const c = contentOf(item);
        if (!c.relation) {
          toast(t("follow.none"));
          return;
        }
        pushMessage(chat, {
          role: "ai",
          kind: "note",
          lead: c.relation,
          bullets: EchoEngine.siblingsOf(item)
            .slice(0, 2)
            .map((s) => t("follow.alsoIn", { s: s.scene ? uiPick(s.scene) : "", zh: tidy(s.zh, 24) })),
        });
        renderThread(chat);
        return;
      }

      if (act === "save") {
        const card = btn.closest(".result-card");
        const item = DECODE_ALL.find((d) => d.id === card.dataset.item);
        if (!item) return;
        const word = EchoEngine.keyOf(item);
        if (isSaved(word)) {
          removeSaved(word);
          btn.textContent = t("res.save");
          btn.classList.remove("is-on");
          toast(t("toast.removed"));
        } else {
          saveWord(item, "chat");
          btn.textContent = t("res.saved");
          btn.classList.add("is-on");
          toast(t("toast.saved"));
        }
        return;
      }

      if (act === "speak") {
        const text = btn.dataset.text || "";
        if (!text) return;
        if (!("speechSynthesis" in window)) {
          toast(t("toast.noSpeak"));
          return;
        }
        const u = new SpeechSynthesisUtterance(text);
        u.lang = "zh-CN";
        u.rate = 0.9;
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(u);
        return;
      }
    }

    const hist = e.target.closest("[data-chat]");
    if (hist) {
      location.hash = "#c/" + hist.dataset.chat;
    }
  });

  /* 提问气泡里按 Enter 直接发送 */
  thread.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    const inp = e.target.closest(".field-input");
    if (!inp) return;
    e.preventDefault();
    const bubble = inp.closest(".bubble");
    const send = bubble && bubble.querySelector('[data-act="ask-send"]');
    if (send) send.click();
  });

  /* 自己打字时把下拉里的选中让出来：两种输入只留一个生效 */
  thread.addEventListener("input", (e) => {
    const inp = e.target.closest(".field-input");
    if (!inp) return;
    const bubble = inp.closest(".bubble");
    if (!bubble || !inp.value.trim()) return;
    bubble.querySelectorAll(".ask-opt.is-on").forEach((b) => {
      b.classList.remove("is-on");
      b.setAttribute("aria-selected", "false");
    });
    const tgl = bubble.querySelector(".ask-pick-btn");
    const label = bubble.querySelector(".ask-pick-val");
    if (tgl) {
      tgl.classList.remove("has-val");
      tgl.setAttribute("aria-expanded", "false");
    }
    const fieldUi = ASK_FIELD_UI[bubble.dataset.step || "scene"] || ASK_FIELD_UI.scene;
    if (label) label.textContent = t(fieldUi.pick);
    const pickBox = bubble.querySelector(".ask-pick");
    if (pickBox) {
      pickBox.classList.remove("is-open");
      const menu = pickBox.querySelector(".ask-menu");
      if (menu) menu.hidden = true;
    }
  });

  /* 点到下拉以外的地方就收起来 */
  document.addEventListener("click", (e) => {
    $$(".ask-pick.is-open").forEach((pickBox) => {
      if (pickBox.contains(e.target)) return;
      const menu = pickBox.querySelector(".ask-menu");
      const tgl = pickBox.querySelector(".ask-pick-btn");
      if (menu) menu.hidden = true;
      if (tgl) tgl.setAttribute("aria-expanded", "false");
      pickBox.classList.remove("is-open");
    });
  });
}

/* =========================================================
   三、每日词卡（方案 A：九张翻卡）
   ---------------------------------------------------------
   一次九张，沿用改版前的九卡网格与翻面形式，配色与组件
   取自当前奶油·墨绿体系；「再换九张」往后挪一批。
   ========================================================= */
const WORD_BATCH = 9;

function pad3(n) {
  return n < 10 ? "00" + n : n < 100 ? "0" + n : String(n);
}

function wordDataByWord(word) {
  const key = String(word || "").trim();
  const items = DECODE_ALL.filter((d) => EchoEngine.keyOf(d).trim() === key);
  if (!items.length) return null;
  return { word: key, item: items[0], items };
}

function wordSizeClass(word) {
  const n = String(word || "").length;
  if (n >= 5) return " is-xlong";
  if (n >= 4) return " is-long";
  return "";
}

const WORD_FLIP_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14.3-4.7M4 5v4h4M4 13a8 8 0 0 0 14.3 4.7M20 19v-4h-4"/></svg>';

function wordCardHTML(entry, open) {
  const { word, item, no } = entry;
  const c = contentOf(item);
  const scene = item.scene ? uiPick(item.scene) : "";
  const ex = tidy(item.zh, 56) || word;
  const literal = c.literal || firstSentence(c.intent) || "";
  const intent = c.intent || "";
  const saved = isSaved(word);

  return `<div class="wcard${wordSizeClass(word)}${open ? " is-flipped" : ""}" role="button" tabindex="0"
      aria-pressed="${open ? "true" : "false"}" data-word="${esc(word)}">
    <div class="wcard-in">
      <div class="face front">
        <div class="wcard-top">
          <span class="wcard-no">${esc(pad3(no))}</span>
          ${scene ? `<span class="wcard-scene">${esc(scene)}</span>` : ""}
        </div>
        <div class="wcard-band"><b>${esc(word)}</b><i>${esc(item.pinyin || "")}</i></div>
        <div class="wcard-ex">${esc(ex)}</div>
        <div class="wcard-en">${esc(literal)}</div>
        <div class="wcard-flip">${WORD_FLIP_ICON} ${esc(t("word.tapFlip"))}</div>
      </div>
      <div class="face back">
        <div class="wcard-top">
          <span class="wcard-no">${esc(pad3(no))}</span>
          <span class="wcard-tag">${esc(t("word.means"))}</span>
        </div>
        <div class="bk-body">
          <div class="bk-row"><span class="bk-k">${esc(t("res.literal"))}</span><span class="bk-v">${esc(literal || "—")}</span></div>
          <div class="bk-row real"><span class="bk-k">${esc(t("res.meant"))}</span><span class="bk-v">${esc(intent || "—")}</span></div>
        </div>
        <div class="wcard-acts">
          <button class="wcard-act${saved ? " is-on" : ""}" type="button" data-wact="save">${esc(saved ? t("word.saved") : t("word.save"))}</button>
          <button class="wcard-act" type="button" data-wact="chat">${esc(t("word.inChat"))}</button>
          <button class="wcard-act" type="button" data-wact="share">${esc(t("word.share"))}</button>
        </div>
        <div class="wcard-flip">${WORD_FLIP_ICON} ${esc(t("word.tapFlipBack"))}</div>
      </div>
    </div>
  </div>`;
}

function renderWord() {
  const grid = $("#wordGrid");
  if (!grid) return;
  const override = state.wordOverride || "";
  const batch = EchoEngine.wordBatch(state.wordOffset || 0, WORD_BATCH, override);

  const title = $("#wordTitle");
  if (title) {
    title.textContent = override
      ? t("word.reviewTitle", { w: "「" + override + "」" })
      : t("word.title");
  }
  const st = $("#streakText");
  if (st) {
    const n = streak();
    st.textContent = t(n === 1 ? "word.streak1" : "word.streak", { n });
  }
  const count = $("#wordCount");
  if (count) count.textContent = t("word.count", { n: batch.list.length, total: batch.total });

  grid.innerHTML = batch.list.map((entry, i) => wordCardHTML(entry, !!override && i === 0)).join("");

  const another = $("#wordAnother");
  if (another) {
    another.onclick = () => {
      state.wordOverride = "";
      state.wordOffset = (state.wordOffset || 0) + 1;
      renderWord();
    };
  }
}

function toggleWordCard(card) {
  if (!card) return;
  const on = card.classList.toggle("is-flipped");
  card.setAttribute("aria-pressed", on ? "true" : "false");
  if (on) markDay();
}

function bindWordGrid() {
  const grid = $("#wordGrid");
  if (!grid) return;

  grid.addEventListener("click", (e) => {
    const actBtn = e.target.closest("[data-wact]");
    if (actBtn) {
      e.stopPropagation();
      const card = actBtn.closest(".wcard");
      if (!card) return;
      const data = wordDataByWord(card.dataset.word);
      if (!data) return;
      const item = data.item;
      const act = actBtn.dataset.wact;
      if (act === "save") {
        if (isSaved(data.word)) {
          removeSaved(data.word);
          actBtn.textContent = t("word.save");
          actBtn.classList.remove("is-on");
          toast(t("toast.removed"));
        } else {
          saveWord(item, "word");
          actBtn.textContent = t("word.saved");
          actBtn.classList.add("is-on");
          toast(t("toast.saved"));
        }
      } else if (act === "chat") {
        startDecode(item.zh || data.word);
      } else if (act === "share") {
        const c = contentOf(item);
        shareText(
          "「" + data.word + "」 " + (item.pinyin || "") + " — " + (c.literal || "") + "\n" + (c.intent || "") + "\n· Echo",
          t("toast.wordCopied")
        );
      }
      return;
    }
    const card = e.target.closest(".wcard");
    if (card) toggleWordCard(card);
  });

  grid.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " " && e.key !== "Spacebar") return;
    const card = e.target.closest(".wcard");
    if (!card || e.target !== card) return;
    e.preventDefault();
    toggleWordCard(card);
  });
}

/* =========================================================
   四、练习
   ========================================================= */
/* 剧本在 js/roleplay.js：8 场景 × 3 轮，手写内容，和自动生成的语料分开 */
const ROUNDS = 3;
const K_DRAFT = "echo.draft.v1";

function sceneOf(id) {
  return SCENES.find((s) => s.id === id) || null;
}

function sceneTitle(scene) {
  return String(uiPick(scene.label) || "");
}

function blankPractice(id) {
  return { id, round: 0, picks: [], done: false, started: Date.now() };
}

function readDraft() {
  const d = readJSON(K_DRAFT, null);
  if (!d || !d.id) return null;
  return sceneOf(d.id) ? d : null;
}

function writeDraft(p) {
  writeJSON(K_DRAFT, { id: p.id, round: p.round, picks: p.picks, started: p.started });
}

function clearDraft() {
  writeJSON(K_DRAFT, null);
}

/* 只有打了分的轮次参与算分：自己写的那句不评分，也不拉低平均 */
function practiceTotals(p) {
  let total = 0;
  let graded = 0;
  p.picks.forEach((pick) => {
    if (typeof pick.score === "number") {
      total += pick.score;
      graded += 1;
    }
  });
  const max = graded * 5;
  return { total, max, graded, pct: max ? Math.round((total / max) * 100) : 0 };
}

/* 例句/选项的第二行是给中文原文配的译文。
   讲解语言选中文时，这一行会和原文完全重复，所以直接空着 */
function trOf(obj) {
  if (!obj || teachLang === "zh") return "";
  return obj[teachLang] || obj.en || "";
}

function noteOf(opt) {
  if (!opt) return "";
  return pick(opt.note || {});
}

/* 场景简介是中英双语；界面切中文时不该还显示英文的设定 */
function briefOf(scene) {
  const b = scene.brief || {};
  return b[uiLang] || b.en || { you: "", them: "", now: "", goal: "" };
}

function renderPracticeIndex() {
  const grid = $("#sceneGrid");
  const idx = $("#practiceIndex");
  const arena = $("#practiceArena");
  const recap = $("#practiceRecap");
  if (idx) idx.hidden = false;
  if (arena) arena.hidden = true;
  if (recap) recap.hidden = true;
  if (!grid) return;

  /* 回到目录就把现场丢掉：再去那场时一律从草稿里恢复，
     否则内存里那份旧的 round 会盖过刚写进 localStorage 的进度 */
  state.practice = null;

  const draft = readDraft();

  grid.innerHTML = SCENES.map((scene) => {
    const on = draft && draft.id === scene.id;
    return `<article class="scene-card${on ? " has-draft" : ""}">
      <div class="scene-top">
        <span class="pill">${esc(t("prac.diff", { n: scene.diff }))}</span>
        <span class="scene-ico" aria-hidden="true">${ICON[scene.icon] || ICON.cup}</span>
      </div>
      <h2 class="scene-title">${esc(sceneTitle(scene))}</h2>
      <p class="scene-line">「${esc(scene.rounds[0].line.zh)}」</p>
      <div class="scene-foot">
        ${
          on
            ? `<span class="scene-meta scene-draft">${esc(
                t("prac.draftMeta", { n: Math.min(draft.picks.length + 1, ROUNDS), r: ROUNDS })
              )}</span>`
            : `<span class="scene-meta">${esc(
                t("prac.meta", { r: ROUNDS, o: scene.rounds[0].options.length })
              )}</span>`
        }
        <a class="btn btn-primary btn-sm" href="#practice/${scene.id}">${esc(
          on ? t("prac.continue") : t("prac.start")
        )}</a>
      </div>
    </article>`;
  }).join("");
}

function renderArena(scene) {
  const idx = $("#practiceIndex");
  const arena = $("#practiceArena");
  const recap = $("#practiceRecap");
  if (idx) idx.hidden = true;
  if (recap) recap.hidden = true;
  if (!arena) return;
  arena.hidden = false;

  /* 换了场景就重开；同一个场景有草稿就接着答 */
  if (!state.practice || state.practice.id !== scene.id) {
    const draft = readDraft();
    if (draft && draft.id === scene.id) {
      /* 有草稿时停在答过的那一轮，让人看到上一轮的反馈再往下走 */
      draft.round = Math.max(0, Math.min(draft.picks.length, ROUNDS - 1));
      state.practice = draft;
      toast(t("prac.draftToast", { n: Math.min(draft.round + 1, ROUNDS) }));
    } else {
      state.practice = blankPractice(scene.id);
    }
  }
  const p = state.practice;
  const r = Math.max(0, Math.min(p.round, ROUNDS - 1));
  const round = scene.rounds[r];
  const answered = p.picks[r] || null;
  const brief = briefOf(scene);

  /* 已经答过的轮次：一问一答排下来当记录 */
  const thread = scene.rounds
    .map((rd, i) => {
      const mine = p.picks[i];
      if (!mine) return "";
      const opt = mine.opt != null ? rd.options[mine.opt] : null;
      return `<div class="arena-line">
          <span class="arena-who">${esc(t("prac.them"))}</span>
          <div class="arena-bubble">${esc(rd.line.zh)}<span class="arena-tr">${esc(trOf(rd.line))}</span></div>
        </div>
        <div class="arena-line is-you">
          <span class="arena-who">${esc(t("prac.you"))}</span>
          <div class="arena-bubble">${esc(mine.zh)}${
            opt ? `<span class="arena-tr">${esc(trOf(opt))}</span>` : ""
          }</div>
        </div>`;
    })
    .join("");

  /* 上一轮反馈：只留最近一次，避免整屏都是点评 */
  let feedback = "";
  if (answered) {
    const opt = answered.opt != null ? round.options[answered.opt] : null;
    const better = round.options.filter((o) => o.score > (answered.score == null ? 5 : answered.score)).length;
    const scoreTxt =
      typeof answered.score === "number" ? `${answered.score} / 5` : t("fb.notGraded");
    const best = round.options.slice().sort((a, b) => b.score - a.score)[0];
    const note = opt
      ? noteOf(opt)
      : t("fb.own", { zh: best.zh });
    feedback = `<div class="feedback">
        <div class="fb-top">
          <span class="fb-score">${esc(scoreTxt)}</span>
          <span class="fb-more">${esc(
            better ? t(better === 1 ? "fb.better" : "fb.betterN", { n: better }) : t("fb.best")
          )}</span>
        </div>
        <p class="fb-note">${esc(note)}</p>
      </div>`;
  }

  const live = answered
    ? ""
    : `<div class="arena-line">
        <span class="arena-who">${esc(t("prac.them"))}</span>
        <div class="arena-bubble">${esc(round.line.zh)}<span class="arena-tr">${esc(
        trOf(round.line)
      )}</span></div>
      </div>`;

  const options = round.options
    .map((opt, i) => {
      const letter = "ABC"[i] || String(i + 1);
      const on = answered && answered.opt === i;
      return `<button class="opt${on ? " is-picked" : ""}" type="button" data-opt="${i}" ${answered ? "disabled" : ""}>
        <span class="opt-no">${letter}</span>
        <span class="opt-main">${esc(opt.zh)}${
        trOf(opt) ? `<span class="opt-tr">${esc(trOf(opt))}</span>` : ""
      }</span>
        ${on && typeof opt.score === "number" ? `<span class="opt-score">${opt.score}/5</span>` : ""}
      </button>`;
    })
    .join("");

  const pickedAll = p.picks.length >= ROUNDS;
  const footer = !answered
    ? `<div class="arena-compose">
        <label class="sr-only" for="customReply">${esc(t("prac.customLabel"))}</label>
        <input class="field" id="customReply" type="text" maxlength="100" placeholder="${esc(
          t("prac.customPh")
        )}" />
        <button class="btn btn-primary" type="button" id="sendCustom">${esc(t("prac.send"))}</button>
      </div>`
    : r < ROUNDS - 1
    ? `<button class="btn btn-primary" type="button" id="nextRound">${esc(t("prac.next"))}</button>`
    : `<button class="btn btn-primary" type="button" id="toRecap">${esc(t("prac.toRecap"))}</button>`;

  const turnPct = Math.round(((answered ? r + 1 : r) / ROUNDS) * 100);

  arena.innerHTML = `
    <div class="arena">
      <aside class="brief">
        <div class="brief-head">
          <h1 class="brief-title">${esc(sceneTitle(scene))}</h1>
          <span class="pill">${esc(t("prac.diff", { n: scene.diff }))}</span>
        </div>
        <div class="brief-row"><div class="brief-k">${esc(t("prac.you"))}</div><div class="brief-v">${esc(brief.you)}</div></div>
        <div class="brief-row"><div class="brief-k">${esc(t("prac.them"))}</div><div class="brief-v">${esc(brief.them)}</div></div>
        <div class="brief-row"><div class="brief-k">${esc(t("prac.now"))}</div><div class="brief-v">${esc(brief.now)}</div></div>
        <div class="brief-row"><div class="brief-k">${esc(t("prac.goal"))}</div><div class="brief-v">${esc(brief.goal)}</div></div>
        <div class="turns">
          <div class="brief-k">${esc(t("prac.roundK"))}</div>
          <div class="track">
            <div class="track-fill" style="width:${turnPct}%"></div>
            <div class="track-knob" style="left:${turnPct}%"></div>
          </div>
          <div class="track-num"><span>${esc(t("prac.roundN", { n: r + 1 }))}</span><span>${esc(
    t("prac.answered", { n: p.picks.length, r: ROUNDS })
  )}</span></div>
        </div>
        <button class="btn btn-ghost" type="button" id="endPractice">${esc(t("prac.end"))}</button>
        <p class="brief-note">${esc(t("prac.endNote"))}</p>
      </aside>

      <div class="arena-main">
        <div class="arena-thread">${thread}${live}</div>
        ${feedback}
        ${
          pickedAll && r === ROUNDS - 1
            ? ""
            : `<div class="pick-k">${esc(
                answered
                  ? t("prac.turnDone", { n: r + 1, r: ROUNDS })
                  : t("prac.turn", { n: r + 1, r: ROUNDS })
              )}</div>`
        }
        ${pickedAll && r === ROUNDS - 1 ? "" : options}
        ${footer}
        <p class="arena-hint">${esc(t("prac.hint"))}</p>
      </div>
    </div>`;

  $$(".opt", arena).forEach((btn) => {
    btn.addEventListener("click", () => {
      if (p.picks[r]) return;
      const i = Number(btn.dataset.opt);
      const opt = round.options[i];
      p.picks[r] = { opt: i, zh: opt.zh, score: opt.score };
      p.round = r;
      if (r === ROUNDS - 1) {
        p.done = true;
        clearDraft();
      } else {
        writeDraft(p);
      }
      state.stats.practice += 1;
      markDay();
      renderArena(scene);
    });
  });

  const next = $("#nextRound", arena);
  if (next) {
    next.onclick = () => {
      p.round = Math.min(r + 1, ROUNDS - 1);
      writeDraft(p);
      renderArena(scene);
    };
  }

  const end = $("#endPractice", arena);
  if (end) {
    end.onclick = () => {
      if (!p.picks.length) {
        clearDraft();
        location.hash = "#practice";
        return;
      }
      if (p.done) {
        location.hash = "#practice/" + scene.id + "/done";
        return;
      }
      writeDraft(p);
      toast(t("prac.draftSaved"));
      location.hash = "#practice";
    };
  }

  const send = $("#sendCustom", arena);
  if (send) {
    const submit = () => {
      const el = $("#customReply", arena);
      const val = el.value.trim();
      if (!val) {
        el.focus();
        return;
      }
      p.picks[r] = { opt: null, zh: val, score: null, free: true };
      p.round = r;
      if (r === ROUNDS - 1) {
        p.done = true;
        clearDraft();
      } else {
        writeDraft(p);
      }
      state.stats.practice += 1;
      markDay();
      renderArena(scene);
    };
    send.onclick = submit;
    $("#customReply", arena).addEventListener("keydown", (e) => {
      if (e.key === "Enter") submit();
    });
  }

  const toRecap = $("#toRecap", arena);
  if (toRecap) toRecap.onclick = () => (location.hash = "#practice/" + scene.id + "/done");
}

function renderRecap(scene) {
  const idx = $("#practiceIndex");
  const arena = $("#practiceArena");
  const recap = $("#practiceRecap");
  if (idx) idx.hidden = true;
  if (arena) arena.hidden = true;
  if (!recap) return;
  recap.hidden = false;

  const p = state.practice;
  if (!p || p.id !== scene.id || !p.picks.length) {
    location.hash = "#practice/" + scene.id;
    return;
  }

  const t2 = practiceTotals(p);
  const grade = t2.pct >= 80 ? "A" : t2.pct >= 55 ? "B" : "C";
  const rows = scene.rounds
    .map((rd, i) => {
      const mine = p.picks[i];
      if (!mine) return "";
      return `<div class="round">
        <span class="round-no">${i + 1}</span>
        <span class="round-main">
          <span class="round-k">${esc(t("recap.round", { n: i + 1, zh: tidy(rd.line.zh, 24) }))}</span>
          <span class="round-v">「${esc(mine.zh)}」</span>
        </span>
        <span class="round-score">${typeof mine.score === "number" ? mine.score + " / 5" : "—"}</span>
      </div>`;
    })
    .join("");

  const worked = [];
  const tryNext = [];
  p.picks.forEach((pick, i) => {
    const rd = scene.rounds[i];
    const best = rd.options.slice().sort((a, b) => b.score - a.score)[0];
    if (typeof pick.score === "number" && pick.score >= 4) {
      worked.push(t("recap.workedItem", { n: i + 1, note: tidy(noteOf(rd.options[pick.opt]) || "", 110) }));
    } else {
      tryNext.push({ zh: best.zh, note: tidy(noteOf(best), 110) });
    }
  });
  if (!worked.length) worked.push(t("recap.stayed"));

  const worst = p.picks
    .map((pick, i) => ({ pick, i }))
    .filter((x) => typeof x.pick.score === "number")
    .sort((a, b) => a.pick.score - b.pick.score)[0];
  const verdict =
    t2.graded === 0
      ? t("recap.verdictOwn", { r: ROUNDS })
      : worst && worst.pick.score <= 2
      ? tidy(noteOf(scene.rounds[worst.i].options[worst.pick.opt]) || "", 150)
      : t("recap.verdictOk", { r: ROUNDS });

  const bestAll = scene.rounds
    .map(
      (rd, i) =>
        rd.options.find(
          (o) => o.score === 5 && (!p.picks[i] || p.picks[i].opt == null || rd.options[p.picks[i].opt].score !== 5)
        ) || null
    )
    .filter(Boolean)[0];

  recap.innerHTML = `
    <div class="recap-banner">
      <div class="recap-k">${esc(t("recap.k", { scene: sceneTitle(scene), r: ROUNDS }))}</div>
      <div class="recap-score-line">
        <span class="recap-score">${t2.graded ? t2.pct : "—"}<small>/ 100</small></span>
        <span class="recap-grade">${t2.graded ? grade : "—"}</span>
      </div>
      <div class="recap-verdict">${esc(verdict)}</div>
      <div class="recap-note">${esc(t("recap.note"))}</div>
    </div>

    <div class="recap-body">
      <div class="rounds">${rows}</div>

      <div class="notes">
        <div class="notes-k">${esc(t("recap.worked"))}</div>
        <ul class="notes-list">${worked.map((w) => `<li>${esc(w)}</li>`).join("")}</ul>
        <div class="notes-sep">
          <div class="notes-k">${esc(t("recap.next"))}</div>
          <ul class="notes-list">
            ${
              tryNext.length
                ? tryNext
                    .map(
                      (w, i) => `<li class="notes-try"><span>${esc(w.note)}</span>
                        <button class="notes-save" type="button" data-save="${i}">${esc(t("recap.save"))}</button>
                        <span class="notes-zh">「${esc(w.zh)}」</span></li>`
                    )
                    .join("")
                : `<li>${esc(t("recap.none"))}</li>`
            }
          </ul>
        </div>
      </div>
    </div>

    <div class="recap-actions">
      <button class="btn btn-primary" type="button" id="logPractice">${esc(t("recap.log"))}</button>
      <a class="btn btn-ghost" href="#practice/${scene.id}">${esc(t("recap.again"))}</a>
      <a class="btn btn-ghost" href="#practice">${esc(t("recap.allScenes"))}</a>
    </div>`;

  const log = $("#logPractice");
  if (log) {
    log.onclick = () => {
      state.stats.lastPractice = { scene: sceneTitle(scene), score: t2.graded ? t2.pct : null, at: Date.now() };
      markDay();
      saveStats();
      const line = bestAll || scene.rounds[0].options[0];
      saveWord(
        {
          id: "practice-" + scene.id,
          core: sceneTitle(scene),
          pinyin: "",
          zh: line.zh,
          content: { en: { literal: line.en || "", intent: noteOf(line) } },
        },
        "practice"
      );
      toast(t("recap.logSaved"));
    };
  }

  $$("[data-save]", recap).forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = tryNext[Number(btn.dataset.save)];
      if (!item) return;
      saveWord(
        {
          id: "practice-" + scene.id + "-" + btn.dataset.save,
          core: sceneTitle(scene),
          pinyin: "",
          zh: item.zh,
          content: { en: { literal: "", intent: item.note } },
        },
        "practice"
      );
      toast(t("toast.saved"));
      btn.textContent = t("recap.saved");
    });
  });
}

/* =========================================================
   五、我的词库
   ========================================================= */
function isSaved(word) {
  return state.saved.some((s) => s.word === word);
}

function saveWord(item, src) {
  const word = EchoEngine.keyOf(item);
  if (!word || isSaved(word)) return;
  const c = contentOf(item);
  state.saved.unshift({
    word,
    pinyin: item.pinyin || "",
    gloss: tidy(c.literal || firstSentence(c.intent) || "", 70),
    intent: tidy(firstSentence(c.intent || ""), 90),
    zh: item.zh || word,
    src: src || "chat",
    at: Date.now(),
    reviewedAt: 0,
  });
  saveSaved();
  markDay();
}

function removeSaved(word) {
  state.saved = state.saved.filter((s) => s.word !== word);
  saveSaved();
}

const DUE_DAYS = 2;

function dueCount() {
  const cutoff = Date.now() - DUE_DAYS * 864e5;
  return state.saved.filter((s) => (s.reviewedAt || s.at) < cutoff).length;
}

function renderWords() {
  const statBox = $("#statGrid");
  if (statBox) {
    const stats = [
      { k: t("stat.streak"), v: streak() },
      { k: t("stat.decoded"), v: state.stats.decodes || 0 },
      { k: t("stat.practice"), v: state.stats.practice || 0 },
      { k: t("stat.saved"), v: state.saved.length },
    ];
    statBox.innerHTML = stats
      .map((s) => `<div class="stat"><div class="stat-k">${esc(s.k)}</div><div class="stat-v">${s.v}</div></div>`)
      .join("");
  }

  const list = $("#wordList");
  if (list) {
    let rows = state.saved.slice();
    if (state.filter === "due") {
      const cutoff = Date.now() - DUE_DAYS * 864e5;
      rows = rows.filter((s) => (s.reviewedAt || s.at) < cutoff);
    } else if (state.filter === "chat" || state.filter === "practice") {
      rows = rows.filter((s) => s.src === state.filter);
    }
    if (state.query) {
      const q = state.query.toLowerCase();
      rows = rows.filter(
        (s) => s.word.toLowerCase().includes(q) || (s.gloss || "").toLowerCase().includes(q)
      );
    }

    if (!rows.length) {
      list.innerHTML = state.saved.length
        ? `<div class="words-empty">
            <b>${esc(t("words.emptyFilter"))}</b>
            <p>${esc(t("words.emptyFilterHint"))}</p>
            <button class="btn btn-ghost btn-sm" type="button" data-empty-act="clear">${esc(t("words.emptyActClear"))}</button>
          </div>`
        : `<div class="words-empty">
            <b>${esc(t("words.emptyNone"))}</b>
            <p>${esc(t("words.emptyNoneHint"))}</p>
            <a class="btn btn-primary btn-sm" href="#word">${esc(t("words.emptyActWord"))}</a>
          </div>`;
    } else {
      list.innerHTML = rows
        .map((s) => {
          const srcKey =
            s.src === "practice" ? "words.srcPractice" : s.src === "word" ? "words.srcWord" : "words.srcChat";
          return `<div class="word-row" data-word="${esc(s.word)}">
            <span class="wr-word">${esc(s.word)}</span>
            <span class="wr-gloss">${esc(s.gloss || s.intent || "")}</span>
            <span class="pill pill-ghost wr-src">${esc(t(srcKey))}</span>
            <span class="wr-date">${esc(relTime(s.at))}</span>
            <button class="wr-del" type="button" data-del="${esc(s.word)}">${esc(t("words.remove"))}</button>
          </div>`;
        })
        .join("");
    }
  }

  const due = $("#dueCard");
  if (due) {
    const n = dueCount();
    due.innerHTML = `<div class="due-k">${esc(t("due.k"))}</div>
      <div class="due-v">${
        n ? esc(t(n === 1 ? "due.v1" : "due.v", { n })) : esc(t("due.all"))
      }</div>
      <button class="btn" type="button" id="reviewBtn"${n ? "" : " disabled"}>${esc(
      n ? t("due.review") : t("due.nothing")
    )}</button>`;
    const rb = $("#reviewBtn");
    if (rb && n) {
      rb.onclick = () => {
        const cutoff = Date.now() - DUE_DAYS * 864e5;
        const first = state.saved
          .filter((x) => (x.reviewedAt || x.at) < cutoff)
          .sort((a, b) => (a.reviewedAt || a.at) - (b.reviewedAt || b.at))[0];
        if (first) {
          first.reviewedAt = Date.now();
          saveSaved();
          state.wordOffset = 0;
          location.hash = "#word/" + encodeURIComponent(first.word);
        }
      };
    }
  }

  const log = $("#logCard");
  if (log) {
    const lp = state.stats.lastPractice;
    log.innerHTML = `<div class="aside-k">${esc(t("log.k"))}</div>
      ${
        lp
          ? `<div class="aside-v">${esc(lp.scene)} · ${esc(
              lp.score == null ? t("log.free") : lp.score + " / 100"
            )} · ${esc(relTime(lp.at))}</div>`
          : `<div class="aside-v">${esc(t("log.none"))}</div>`
      }
      <a class="aside-link" href="#practice">${esc(t("log.open"))}</a>`;
  }

  /* 设置与数据：语言住在右上「设置」浮层里，这里只做入口 */
  const set = $("#settingsCard");
  if (set) {
    set.innerHTML = `<div class="aside-k">${esc(t("setCard.k"))}</div>
      <div class="aside-v">${esc(t("setCard.v"))}</div>
      <button class="aside-link" type="button" id="setOpen">${esc(t("setCard.open"))}</button>`;
    const b = $("#setOpen");
    if (b)
      b.onclick = () => {
        const av = $("#avatarBtn");
        if (av) av.click();
      };
  }
}

/* =========================================================
   六、语言浮层与其它绑定
   ========================================================= */
function buildTeachSeg() {
  const seg = $("#teachSeg");
  if (!seg) return;
  const avail = availableTeachLangs(DECODE_ALL);
  if (!avail.includes(draftTeach)) draftTeach = avail[0] || "en";
  seg.innerHTML = avail
    .map(
      (k) =>
        `<button class="seg-btn" type="button" data-lang="${k}" aria-pressed="${
          k === draftTeach
        }">${LANGS[k].label}</button>`
    )
    .join("");
}

/* 界面语言只有中英：日语讲解可以先留着，但界面文案没有日文一套 */
function buildUiSeg() {
  const seg = $("#uiSeg");
  if (!seg) return;
  seg.innerHTML = Object.keys(UI_LANGS)
    .map(
      (k) =>
        `<button class="seg-btn" type="button" data-lang="${k}" aria-pressed="${
          k === draftUi
        }">${UI_LANGS[k].label}</button>`
    )
    .join("");
}

function rerender() {
  const view = document.body.dataset.view;
  if (view === "decode") {
    /* 切语言时 if 在 #new 或某个会话上：别把首页盖回来 */
    if (location.hash === "#new" || /^#c\//.test(location.hash)) {
      const chat = currentChat();
      renderHistory();
      renderRefs();
      if (state.clip && state.clip.open) renderClip();
      if (chat) {
        renderChatHead(chat);
        renderThread(chat);
      } else {
        renderChatHead(null);
        renderEmptyThread();
      }
    } else {
      renderResume();
      renderExamples();
      renderDoorWord();
    }
  } else if (view === "word") {
    renderWord();
  } else if (view === "practice") {
    const parts = location.hash.replace(/^#/, "").split("/");
    if (!parts[1]) renderPracticeIndex();
    else if (parts[2] === "done") renderRecap(sceneOf(parts[1]));
    else renderArena(sceneOf(parts[1]));
  } else if (view === "words") {
    renderWords();
  }
}

function newChatRecord(text) {
  const clean = String(text || "").trim();
  return {
    id: uid(),
    title: tidy(clean, 18),
    created: Date.now(),
    updated: Date.now(),
    seed: "",
    refs: [],
    messages: [],
  };
}

function startDecode(text) {
  const clean = String(text || "").trim();
  if (!clean) return;
  const chat = newChatRecord(clean);
  chat.seed = clean;
  state.chats.unshift(chat);
  saveChats();
  state.chatId = chat.id;
  location.hash = "#c/" + chat.id;
  /* 已经在同一个 hash（新会话）时 hashchange 不触发，手动走一遍 */
  if (location.hash === "#c/" + chat.id && !$("#chatScreen").hidden) {
    showChat(chat);
  }
}

/* 把一句话送进当前会话；没有打开中的会话（#new 空白页）就先建一个。
   输入框上方引用的片段随这条消息一起带走，发完清空 */
function sendChatText(text, refsArg) {
  const clean = String(text || "").trim();
  if (!clean) return;
  let chat = currentChat();
  if (!chat) {
    chat = newChatRecord(clean);
    state.chats.unshift(chat);
    state.chatId = chat.id;
    saveChats();
    location.hash = "#c/" + chat.id;
  }
  const refs = (refsArg || state.refs || []).slice();
  handleUserText(chat, clean, refs);
  if (state.refs && state.refs.length) {
    state.refs = [];
    syncRefsToChat();
    renderRefs();
  }
}

function openSettings() {
  const avatar = $("#avatarBtn");
  const pop = $("#avatarPop");
  if (!avatar || !pop) return;
  draftUi = uiLang;
  draftTeach = teachLang;
  buildUiSeg();
  buildTeachSeg();
  pop.hidden = false;
  avatar.setAttribute("aria-expanded", "true");
}

function closeSettings(focusBack) {
  const avatar = $("#avatarBtn");
  const pop = $("#avatarPop");
  if (!pop || pop.hidden) return;
  pop.hidden = true;
  if (avatar) {
    avatar.setAttribute("aria-expanded", "false");
    if (focusBack) avatar.focus();
  }
}

/* ---- 窄屏历史抽屉（≤1080）：顶栏「历史」按钮开合，样式见 main.css ---- */
function openSide() {
  const btn = $("#chatHist");
  const side = $("#chatSide");
  if (!side) return;
  document.body.classList.add("side-open");
  if (btn) btn.setAttribute("aria-expanded", "true");
  const closeBtn = $("#sideClose");
  if (closeBtn) {
    try {
      closeBtn.focus({ preventScroll: true });
    } catch (e) {
      closeBtn.focus();
    }
  }
}

function closeSide(focusBack) {
  if (!document.body.classList.contains("side-open")) return;
  document.body.classList.remove("side-open");
  const btn = $("#chatHist");
  if (btn) {
    btn.setAttribute("aria-expanded", "false");
    if (focusBack) btn.focus();
  }
}

/* 设置只在点「保存」后生效：界面语言、讲解语言一起写回并重绘当前这一屏 */
function commitSettings() {
  const avail = availableTeachLangs(DECODE_ALL);
  let nextUi = UI[draftUi] ? draftUi : uiLang;
  let nextTeach = LANGS[draftTeach] ? draftTeach : teachLang;
  const hadTeachPref = !!lsGet("echo.teachLang", null);
  /* 从没单独定过讲解语言时，换界面语言顺带把讲解也带上（能选的话） */
  if (!hadTeachPref && nextUi !== uiLang && draftTeach === teachLang && avail.includes(nextUi)) {
    nextTeach = nextUi;
  }
  if (!avail.includes(nextTeach)) nextTeach = avail[0] || "en";

  uiLang = nextUi;
  teachLang = nextTeach;
  draftUi = nextUi;
  draftTeach = nextTeach;
  lsSet("echo.uiLang", uiLang);
  lsSet("echo.teachLang", teachLang);
  applyI18n();
  buildUiSeg();
  buildTeachSeg();
  rerender();
  closeSettings(false);
  toast(t("set.savedToast"));
}

function bindChrome() {
  /* 设置浮层：点开是当前设置；选项只改草稿，点 Save 才应用 */
  const avatar = $("#avatarBtn");
  const pop = $("#avatarPop");
  if (avatar && pop) {
    avatar.addEventListener("click", (e) => {
      e.stopPropagation();
      if (pop.hidden) openSettings();
      else closeSettings(false);
    });
    document.addEventListener("click", (e) => {
      if (pop.hidden) return;
      if (pop.contains(e.target) || e.target === avatar) return;
      closeSettings(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !pop.hidden) closeSettings(false);
    });
  }

  /* 侧栏 Settings：和头像同一个浮层，不另做一屏 */
  const sideSet = $("#sideSettings");
  if (sideSet && avatar && pop) {
    sideSet.addEventListener("click", () => {
      openSettings();
      avatar.scrollIntoView({ block: "nearest" });
    });
  }

  /* 界面语言草稿：只重画分段高亮，不立刻改页面 */
  const uiSeg = $("#uiSeg");
  if (uiSeg) {
    uiSeg.addEventListener("click", (e) => {
      /* buildUiSeg 会换掉整组按钮，点击目标随即脱离 DOM；
         不拦住冒泡，外层的「点外面关闭」会把它当成点到浮层外面 */
      e.stopPropagation();
      const b = e.target.closest(".seg-btn");
      if (!b || b.dataset.lang === draftUi) return;
      draftUi = b.dataset.lang;
      buildUiSeg();
    });
  }

  const popX = $("#popClose");
  if (popX && pop) {
    popX.addEventListener("click", () => closeSettings(true));
  }

  /* 讲解语言草稿：同上，等 Save */
  const seg = $("#teachSeg");
  if (seg) {
    seg.addEventListener("click", (e) => {
      e.stopPropagation();
      const b = e.target.closest(".seg-btn");
      if (!b || b.dataset.lang === draftTeach) return;
      draftTeach = b.dataset.lang;
      buildTeachSeg();
    });
  }

  const saveBtn = $("#setSave");
  if (saveBtn) {
    saveBtn.addEventListener("click", commitSettings);
  }

  const clearBtn = $("#clearBtn");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      /* 清空不可撤销：这一类保留确认弹窗（个别内嵌浏览器没有 confirm，没有就放行） */
      try {
        if (!window.confirm(t("set.clearConfirm"))) return;
      } catch (e) {
        /* 没有 confirm 就继续 */
      }
      state.chats = [];
      state.saved = [];
      state.stats = { decodes: 0, practice: 0, days: [], lastPractice: null };
      saveChats();
      saveSaved();
      saveStats();
      toast(t("toast.cleared"));
      location.hash = "#home";
      route();
    });
  }

  /* 词卡九宫格：翻面、背面存词/放进对话/分享 */
  bindWordGrid();

  /* 首页 */
  const homeInput = $("#homeInput");
  const homeCount = $("#homeCount");
  if (homeInput) {
    const sync = () => {
      if (homeCount) homeCount.textContent = String(homeInput.value.length);
      homeInput.style.height = "auto";
      homeInput.style.height = Math.min(homeInput.scrollHeight, 260) + "px";
    };
    homeInput.addEventListener("input", sync);
    homeInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        $("#homeForm").requestSubmit();
      }
    });
  }

  const homeForm = $("#homeForm");
  if (homeForm) {
    homeForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = (homeInput.value || "").trim();
      if (!val) {
        homeInput.focus();
        return;
      }
      homeInput.value = "";
      if (homeCount) homeCount.textContent = "0";
      homeInput.style.height = "auto";
      startDecode(val);
    });
  }

  const exGrid = $("#exGrid");
  if (exGrid) {
    exGrid.addEventListener("click", (e) => {
      const card = e.target.closest("[data-line]");
      if (card) startDecode(card.dataset.line);
    });
  }

  /* 会话 */
  bindThread();

  const chatForm = $("#chatForm");
  const chatInput = $("#chatInput");
  if (chatForm && chatInput) {
    const grow = () => {
      chatInput.style.height = "auto";
      chatInput.style.height = Math.min(chatInput.scrollHeight, 140) + "px";
    };
    chatInput.addEventListener("input", grow);
    chatInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        chatForm.requestSubmit();
      }
    });
    chatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = chatInput.value.trim();
      if (!text) return;
      chatInput.value = "";
      grow();
      sendChatText(text);
    });
  }

  /* 窄屏历史抽屉：顶栏「历史」按钮开合；遮罩、×、Esc 关闭 */
  const histBtn = $("#chatHist");
  if (histBtn) {
    histBtn.addEventListener("click", () => {
      if (document.body.classList.contains("side-open")) closeSide(true);
      else openSide();
    });
  }
  const sideClose = $("#sideClose");
  if (sideClose) sideClose.addEventListener("click", () => closeSide(true));
  const sideBackdrop = $("#sideBackdrop");
  if (sideBackdrop) sideBackdrop.addEventListener("click", () => closeSide(false));
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (state.clip && state.clip.open) closeClip(true);
    else if (document.body.classList.contains("side-open")) closeSide(true);
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 1080 && document.body.classList.contains("side-open")) closeSide(false);
  });

  /* 历史栏顶部「全部 / 收藏」筛选 */
  const histTabs = $("#histTabs");
  if (histTabs) {
    histTabs.addEventListener("click", (e) => {
      const b = e.target.closest("[data-hfilter]");
      if (b) setHistFilter(b.dataset.hfilter);
    });
  }

  const newChat = $("#newChat");
  if (newChat) {
    newChat.addEventListener("click", () => {
      closeSide(false);
      const was = location.hash;
      location.hash = "#new";
      /* 已经在 #new 时 hash 不变，hashchange 不触发，自己重走一遍 */
      if (was === "#new") showNewChat();
      if (chatInput) chatInput.focus();
    });
  }

  /* 历史列表：点条目开旧会话（抽屉里点完自动收起），书签切换收藏，垃圾桶删掉这一条 */
  const histList = $("#histList");
  if (histList) {
    histList.addEventListener("click", (e) => {
      const starBtn = e.target.closest("[data-star-chat]");
      if (starBtn) {
        toggleStar(starBtn.dataset.starChat);
        return;
      }
      const delBtn = e.target.closest("[data-del-chat]");
      if (delBtn) {
        deleteChatWithUndo(delBtn.dataset.delChat);
        return;
      }
      const emptyAct = e.target.closest("[data-hfilter]");
      if (emptyAct) {
        setHistFilter(emptyAct.dataset.hfilter);
        return;
      }
      const item = e.target.closest("[data-chat]");
      if (item) {
        closeSide(false);
        location.hash = "#c/" + item.dataset.chat;
      }
    });
  }

  /* 引用其他会话：回形针打开选择器；选会话 → 选一句；引用条上的 × 移除 */
  const clipBtn = $("#chatClip");
  if (clipBtn) {
    clipBtn.addEventListener("click", () => {
      if (state.clip && state.clip.open) closeClip(false);
      else openClip();
    });
  }
  const clipModal = $("#clipModal");
  if (clipModal) {
    const clipX = $("#clipClose");
    if (clipX) clipX.addEventListener("click", () => closeClip(true));
    const clipMask = $("#clipBackdrop");
    if (clipMask) clipMask.addEventListener("click", () => closeClip(false));
    const clipBack = $("#clipBack");
    if (clipBack) {
      clipBack.addEventListener("click", () => {
        if (!state.clip) return;
        state.clip.chatId = null;
        renderClip();
      });
    }
    const clipBody = $("#clipBody");
    if (clipBody) {
      clipBody.addEventListener("click", (e) => {
        const chatItem = e.target.closest("[data-clip-chat]");
        if (chatItem) {
          if (!state.clip) return;
          state.clip.chatId = chatItem.dataset.clipChat;
          renderClip();
          return;
        }
        const lineItem = e.target.closest("[data-clip-idx]");
        if (!lineItem) return;
        const chat = state.chats.find((c) => c.id === (state.clip && state.clip.chatId));
        if (!chat) return;
        const lines = chat.messages.filter((m) => m.role === "me" && (m.text || "").trim());
        const m = lines[Number(lineItem.dataset.clipIdx)];
        if (!m) return;
        const ok = addRef({
          chatId: chat.id,
          chatTitle: chat.title || t("chat.untitled"),
          text: m.text.trim(),
        });
        if (ok) closeClip(true);
        else renderClip();
      });
    }
  }
  const refChips = $("#refChips");
  if (refChips) {
    refChips.addEventListener("click", (e) => {
      const x = e.target.closest("[data-rm-ref]");
      if (x) removeRefAt(Number(x.dataset.rmRef));
    });
  }

  const del = $("#chatDelete");
  if (del) {
    del.addEventListener("click", () => {
      const chat = currentChat();
      if (!chat) return;
      deleteChatWithUndo(chat.id);
    });
  }

  /* 词库筛选与搜索 */
  const filter = $("#wordFilter");
  if (filter) {
    filter.addEventListener("click", (e) => {
      const b = e.target.closest("[data-filter]");
      if (!b) return;
      state.filter = b.dataset.filter;
      $$("[data-filter]", filter).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      renderWords();
    });
  }
  const search = $("#wordSearch");
  if (search) {
    search.addEventListener("input", () => {
      state.query = search.value.trim();
      renderWords();
    });
  }
  const list = $("#wordList");
  if (list) {
    list.addEventListener("click", (e) => {
      const emptyAct = e.target.closest("[data-empty-act]");
      if (emptyAct && emptyAct.dataset.emptyAct === "clear") {
        state.filter = "all";
        state.query = "";
        if (filter) {
          $$("[data-filter]", filter).forEach((x) =>
            x.setAttribute("aria-pressed", String(x.dataset.filter === "all"))
          );
        }
        if (search) search.value = "";
        renderWords();
        return;
      }
      const del2 = e.target.closest("[data-del]");
      if (!del2) return;
      const word = del2.dataset.del;
      const atIdx = state.saved.findIndex((s) => s.word === word);
      if (atIdx < 0) return;
      const removed = state.saved[atIdx];
      removeSaved(word);
      renderWords();
      /* 移除词条同样给 5 秒撤销，点撤销按原位置放回去 */
      toast(t("toast.removed"), {
        act: t("toast.undo"),
        ms: 5000,
        onAct: function () {
          if (state.saved.some((s) => s.word === removed.word)) return;
          state.saved.splice(Math.min(atIdx, state.saved.length), 0, removed);
          saveSaved();
          renderWords();
        },
      });
    });
  }
}

/* =========================================================
   七、启动
   ========================================================= */
/* 启动失败时把原因摆到页面上：微信里没有控制台，
   只留 console.error 等于什么都没说，点不动还是点不动 */
function bootFail(e) {
  if (window.console && console.error) console.error("[Echo] boot failed:", e);
  if (document.getElementById("bootErr")) return;
  const bar = document.createElement("div");
  bar.id = "bootErr";
  bar.setAttribute("role", "alert");
  bar.textContent =
    (uiLang === "zh" ? "页面没能启动：" : "Echo failed to start: ") +
    (e && e.message ? e.message : String(e));
  bar.style.cssText =
    "position:fixed;left:0;right:0;bottom:0;z-index:9999;" +
    "padding:10px 14px;font:12.5px/1.5 -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;" +
    "background:#7a2f27;color:#fff8ef;text-align:center;word-break:break-word";
  document.body.appendChild(bar);
}

function init() {
  try {
    applyI18n();
    buildUiSeg();
    buildTeachSeg();
    bindChrome();
  } catch (e) {
    bootFail(e);
    return;
  }

  window.addEventListener("hashchange", route);
  /* file:// 下个别内核（微信内置浏览器就是）禁止 replaceState，
     抛出来会把后面的渲染整段带走，地址栏好不好看远不如页面能点 */
  if (!location.hash) {
    try {
      history.replaceState(null, "", "#home");
    } catch (e) {
      /* 忽略：不支持就算了 */
    }
  }

  try {
    route();
  } catch (e) {
    bootFail(e);
    return;
  }

  /* 首页的空输入框聚焦：打开就能粘，不要先点一下 */
  const home = $("#homeScreen");
  if (home && !home.hidden && $("#homeInput")) {
    $("#homeInput").focus({ preventScroll: true });
  }
}

window.addEventListener("DOMContentLoaded", init);
