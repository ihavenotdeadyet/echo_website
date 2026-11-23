/* =========================================================
   Echo · 界面文案（多语言）
   -----------------------------------------------------
   这里只放"界面文字"：标题、按钮、表头、空状态、提示语。
   教学内容（讲解、例句、点评）不在这里，放在 data.js 的
   content 字段里，按语言键存放。

   ★ 新增一门界面语言：在 UI 里加一个键（复制 en 整块改文字），
     再在 LANGS 里加一项 —— 页签栏的分段控件是照着 LANGS 自动生成的，
     不用去改 index.html。
   ★ 新增一门"教学语言"：见 data.js 顶部说明。
   ========================================================= */

const UI = {
  /* ---------------- English ---------------- */
  en: {
    "html.lang": "en",
    "brand": "ECHO · 弦外之音",
    "hero.title": "Grammar perfect.<br>Communication off.",
    "hero.literal": "LITERAL",
    "hero.subtext": "SUBTEXT",
    "hero.meta1": "3 sections",
    "hero.meta2": "For learners of Chinese",
    "hero.meta3": "Demo v0.2",

    "tab.decode": "Decode a line",
    "tab.cards": "Today's word",
    "tab.roleplay": "Role-play",

    "decode.title": "See both layers at once",
    "decode.sub":
      "Every line has a surface reading and a real one. Chinese learners usually catch the first and miss the second.",
    "decode.placeholder": "e.g. 行吧 / 改天请你吃饭 / 再说吧",
    "decode.button": "Decode",
    "decode.loading": "Reading it…",
    "decode.empty": "Type a line that confused you, or start with one below.",
    "decode.again": "Try another line",
    "decode.error": "Something went wrong: ",

    "ask.kicker": "One more thing",
    "ask.title": "Where did you hear it?",
    "ask.sub":
      "The same line means different things in different scenes. Pick one, and the card explains that reading.",
    "ask.other": "Other · describe it",
    "ask.otherHint": "e.g. my boss said it in the group chat",
    "ask.go": "Show me",
    "ask.yourScene": "Your scene",
    "ask.customNote":
      "This scene isn't in the corpus yet, so the reading below is the general one. Pick a corpus scene to see how it changes.",

    "result.literal": "Surface reading",
    "result.intent": "What they actually mean",
    "result.relation": "Relationship signal",
    "result.replies": "Better replies",
    "result.conf": "Confidence",
    "conf.high": "high",
    "conf.mid": "likely",
    "conf.low": "uncertain",
    "result.pinyin": "pinyin",
    "result.context": "What was said before",
    "result.scene": "Scene",
    "result.others": "Same line, another scene",
    "result.source": "Corpus",
    "result.said": "said",

    "cards.title": "Today's cards",
    "cards.sub":
      "Nine at a time. Every one of these words is used differently by native speakers — tap a card to see how.",
    "cards.refresh": "Another nine",
    "cards.words": "words",
    "cards.flip": "Tap to flip",
    "cards.trap": "The trap",
    "cards.real": "What it really means",
    "cards.examples": "In use",

    "rp.title": "Now you answer",
    "rp.sub":
      "Understanding a line and knowing how to reply are two different skills. Five scenes, one reply each — see how yours lands.",
    "rp.prompt": "How would you reply?",
    "rp.good": "This one lands well.",
    "rp.bad": "This one will cause trouble.",
    "rp.next": "Next question →",
    "rp.again": "Start over",
    "rp.stepUnit": "Scene",
    "rp.score": "Score",
    "rp.seeResult": "See result →",
    "rp.doneTitle": "That's the round.",
    "rp.doneTop": "Five out of five. You read the room, not just the words.",
    "rp.doneMid":
      "Steady. One or two lines still land wrong — that's the part worth practising.",
    "rp.doneLow":
      "Most of these read as the literal meaning. Run the round again and watch what changes.",
    "rp.recap": "Your answers",

    "footer.note": "Chuyan Project · prototype",
    "footer.ui": "Interface",
    "footer.teach": "Explanations",
  },

  /* ---------------- 中文（内部校对用） ---------------- */
  zh: {
    "html.lang": "zh-CN",
    "brand": "ECHO · 弦外之音",
    "hero.title": "语法全对，交际全错。",
    "hero.literal": "字面",
    "hero.subtext": "潜台词",
    "hero.meta1": "3 个板块",
    "hero.meta2": "面向中文学习者",
    "hero.meta3": "演示 v0.2",

    "tab.decode": "场景解码",
    "tab.cards": "每日词卡",
    "tab.roleplay": "角色扮演",

    "decode.title": "一层一层看",
    "decode.sub": "每句话都有表层和真实两层。学习者通常听懂了第一层，漏掉了第二层。",
    "decode.placeholder": "例如：行吧 / 改天请你吃饭 / 再说吧",
    "decode.button": "解码",
    "decode.loading": "正在读…",
    "decode.empty": "输入一句让你困惑的中文，或直接从下面挑一个。",
    "decode.again": "换个例子",
    "decode.error": "出错了：",

    "ask.kicker": "再问一句",
    "ask.title": "这句话是在哪儿听到的？",
    "ask.sub": "同一句话，场景不同，意思也不同。选一个场景，卡片就按那个场景解释。",
    "ask.other": "其他 · 我来描述",
    "ask.otherHint": "例如：老板在群里说的",
    "ask.go": "看解释",
    "ask.yourScene": "你的场景",
    "ask.customNote":
      "这个场景还不在语料库里，下面是这个词最普遍的读法。选一个语料里的场景，能看到它怎么变。",

    "result.literal": "字面意思",
    "result.intent": "真正想说的",
    "result.relation": "关系信号",
    "result.replies": "更合适的回法",
    "result.conf": "置信度",
    "conf.high": "高",
    "conf.mid": "较高",
    "conf.low": "不确定",
    "result.pinyin": "拼音",
    "result.context": "上文",
    "result.scene": "场景",
    "result.others": "同一句，换个场景",
    "result.source": "语料库",
    "result.said": "说",

    "cards.title": "今天的词卡",
    "cards.sub": "一次九张。这些词母语者的用法都和字面不一样，点卡片看背面。",
    "cards.refresh": "换一批",
    "cards.words": "个词",
    "cards.flip": "点击翻面",
    "cards.trap": "容易误解",
    "cards.real": "真正意思",
    "cards.examples": "例句",

    "rp.title": "换你来接这句话",
    "rp.sub": "知道意思和会回话，中间还差一步。五个情景，各选一句，看看你的回法会落成什么样。",
    "rp.prompt": "你会怎么回？",
    "rp.good": "这个回答很得体。",
    "rp.bad": "这个回答容易出问题。",
    "rp.next": "下一题 →",
    "rp.again": "从头再来",
    "rp.stepUnit": "情景",
    "rp.score": "得分",
    "rp.seeResult": "看结果 →",
    "rp.doneTitle": "这一轮走完了。",
    "rp.doneTop": "五题全对。你读到的是场面，不只是字面。",
    "rp.doneMid": "基本稳。还有一两句会掉进坑里，正好是值得练的部分。",
    "rp.doneLow": "多数还停在字面意思上。再来一轮，看看哪里变了。",
    "rp.recap": "你的选择",

    "footer.note": "雏雁立项 · 原型",
    "footer.ui": "界面语言",
    "footer.teach": "讲解语言",
  },
  /* ---------------- 日本語 ---------------- */
  ja: {
    "html.lang": "ja",
    "brand": "ECHO · 弦外之音",
    "hero.title": "文法は完璧。<br>会話が成立しない。",
    "hero.literal": "直訳",
    "hero.subtext": "本音",
    "hero.meta1": "3つのセクション",
    "hero.meta2": "中国語学習者向け",
    "hero.meta3": "デモ v0.2",

    "tab.decode": "セリフを読む",
    "tab.cards": "今日の単語",
    "tab.roleplay": "ロールプレイ",

    "decode.title": "二つの層を一度に見る",
    "decode.sub":
      "どのセリフにも、表面の意味と本当の意味があります。学習者はたいてい前者を拾い、後者を落とします。",
    "decode.placeholder": "例：行吧 / 改天请你吃饭 / 再说吧",
    "decode.button": "読み解く",
    "decode.loading": "読んでいます…",
    "decode.empty": "戸惑ったセリフを入力するか、下の例から選んでください。",
    "decode.again": "別のセリフを試す",
    "decode.error": "エラーが発生しました：",

    "ask.kicker": "もう一つ",
    "ask.title": "どこで聞いた言葉？",
    "ask.sub":
      "同じセリフでも、場面が違えば意味も変わります。場面を選ぶと、その場面の読み方を表示します。",
    "ask.other": "その他・自分で書く",
    "ask.otherHint": "例：上司がグループチャットで言った",
    "ask.go": "見る",
    "ask.yourScene": "あなたの場面",
    "ask.customNote":
      "この場面はまだコーパスにありません。下はこの言葉の一般的な読み方です。コーパスの場面を選ぶと、どう変わるか分かります。",

    "result.literal": "字面の意味",
    "result.intent": "本当の意図",
    "result.relation": "関係のシグナル",
    "result.replies": "より良い返し",
    "result.conf": "確信度",
    "conf.high": "高い",
    "conf.mid": "やや高い",
    "conf.low": "不確か",
    "result.pinyin": "ピンイン",
    "result.context": "直前のやりとり",
    "result.scene": "場面",
    "result.others": "同じセリフ、別の場面",
    "result.source": "コーパス",
    "result.said": "が言った",

    "cards.title": "今日のカード",
    "cards.sub":
      "一度に9枚。どの語も母語話者は字面と違う使い方をします。タップで裏面を。",
    "cards.refresh": "別の9枚",
    "cards.words": "語",
    "cards.flip": "タップで裏返す",
    "cards.trap": "誤解しやすい点",
    "cards.real": "本当の意味",
    "cards.examples": "例文",

    "rp.title": "では、あなたが返す番",
    "rp.sub":
      "意味がわかることと、うまく返せることは別の技能です。5つの場面、それぞれ一言だけ返してみましょう。",
    "rp.prompt": "どう返しますか？",
    "rp.good": "この返しは好印象です。",
    "rp.bad": "この返しは角が立ちます。",
    "rp.next": "次の問題 →",
    "rp.again": "最初から",
    "rp.stepUnit": "シーン",
    "rp.score": "スコア",
    "rp.seeResult": "結果を見る →",
    "rp.doneTitle": "一周、終わりです。",
    "rp.doneTop": "5問全問正解。言葉ではなく、場の空気を読めています。",
    "rp.doneMid": "まずまず。あと一、二問は引っかかります。そこが練習どころです。",
    "rp.doneLow": "多くが字面どおりの受け取りでした。もう一周して、何が変わるか見てみましょう。",
    "rp.recap": "あなたの選択",

    "footer.note": "雏雁プロジェクト · 試作版",
    "footer.ui": "表示言語",
    "footer.teach": "解説言語",
  },
};

/* 语言清单：label 显示在右下角下拉里 */
const LANGS = {
  en: { label: "English" },
  zh: { label: "中文" },
  ja: { label: "日本語" },
};

/* ---------------------------------------------------------
   运行时状态：界面语言与教学语言彼此独立
   - uiLang   ：按钮、标题用什么语言（默认英语）
   - teachLang：讲解、点评用什么语言（默认英语）
   两者分开，是因为"界面英语 + 讲解日语"是合理组合。
   --------------------------------------------------------- */
const DEFAULT_UI = "en";
const DEFAULT_TEACH = "en";

/* 存本地偏好。file:// 下个别浏览器（如 Safari）会禁用 localStorage，
   这里兜一层，读不到就当没有，写失败也不影响使用 */
function lsGet(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch (e) {
    return fallback;
  }
}

function lsSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (e) {
    /* 忽略：只是记不住偏好，不影响功能 */
  }
}

let uiLang = lsGet("echo.uiLang", DEFAULT_UI);
let teachLang = lsGet("echo.teachLang", DEFAULT_TEACH);

/* URL 参数可覆盖：?ui=zh&teach=en，方便演示时直接切 */
const params = new URLSearchParams(location.search);
if (params.get("ui") && UI[params.get("ui")]) uiLang = params.get("ui");
if (params.get("teach")) teachLang = params.get("teach");

/* 当前界面语言的取词函数；缺词时回落到英语，不会显示 undefined。
   第二个参数可选，用来填 {占位符}：t("rp.step", { n: 1, total: 5 })
   —— 轮次、得分这类数字不该写死在文案里，否则三种语言各要背一套格式 */
function t(key, vars) {
  const pack = UI[uiLang] || UI.en;
  let val = pack[key];
  if (val === undefined) val = UI.en[key] !== undefined ? UI.en[key] : key;
  if (vars) {
    val = String(val).replace(/\{(\w+)\}/g, (whole, name) =>
      vars[name] !== undefined ? vars[name] : whole
    );
  }
  return val;
}

/* 从"按语言分键"的对象里取当前教学语言的内容，
   缺该语言时回落到英语（这是新增语言时最重要的一条保险） */
function pick(obj) {
  if (!obj) return "";
  if (typeof obj === "string") return obj;
  return obj[teachLang] !== undefined
    ? obj[teachLang]
    : obj.en !== undefined
    ? obj.en
    : Object.values(obj)[0] || "";
}

/* 某条内容目前有哪些教学语言可选（用于右下角下拉） */
function availableTeachLangs(items) {
  const set = new Set();
  items.forEach((it) => {
    if (it.content) Object.keys(it.content).forEach((k) => set.add(k));
  });
  return Object.keys(LANGS).filter((k) => set.has(k));
}

