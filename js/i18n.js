/* =========================================================
   Echo · 界面文案（多语言）
   -----------------------------------------------------
   这里只放"界面文字"：标题、按钮、表头、空状态、提示语。
   教学内容不在这里：讲解在 data.js 的 content 字段，剧本在
   roleplay.js，各按语言键存放。

   ★ 界面语言（uiLang）与讲解语言（teachLang）彼此独立：
     可以中文界面 + 英文讲解，这是面向留学生最常见的组合。
   ★ 新增一门界面语言：复制 en 整块改文字，加进 UI 与 UI_LANGS。
     页面元素靠 data-i18n / data-i18n-ph / data-i18n-aria 取词，
     不用在 app.js 里逐个接。
   ★ 新增一门讲解语言：见 data.js 顶部说明，再补 LANGS。
   ========================================================= */

const UI = {
  /* ---------------- English ---------------- */
  en: {
    "doc.title": "Echo — what a Chinese line really meant",

    /* 顶栏 */
    "nav.aria": "Sections",
    "nav.decode": "Decode",
    "nav.word": "Word",
    "nav.practice": "Practice",
    "nav.words": "My words",

    /* 顶栏与设置浮层 */
    "set.open": "Settings",
    "set.title": "Settings",
    "set.ui": "Interface",
    "set.uiNote": "Menus, buttons and notes on this page.",
    "set.teach": "Explanations",
    "set.teachNote": "The reading, the notes and the example lines.",
    "set.storage": "Storage",
    "set.storageNote": "Conversations and saved words stay in this browser. Nothing is uploaded.",
    "set.clear": "Clear local data",
    "set.clearConfirm": "Clear all conversations, saved words, records and settings on this device? This cannot be undone.",
    "set.save": "Save",
    "set.savedToast": "Settings saved",
    "set.applyNote": "Changes take effect after you press Save.",
    "set.helpTitle": "How saving and review work",
    "set.help1": "My words only keeps words you save yourself: Save word on a decode result, Save on the back of a word card, or saving from a practice recap.",
    "set.help2": "A saved word becomes due for review 2 days after you saved it or last reviewed it.",
    "set.help3": "Review opens the word that has waited longest on its card and records one review.",
    "set.help4": "Clear local data removes conversations, saved words and stats from this browser only.",
    "pop.close": "Close",

    /* 首页 */
    "resume.label": "Continue where you left off",
    "resume.btn": "Resume",
    "resume.share": "Share",
    "resume.meta": "· decoded {t}",
    "home.title": "They said it. What did they mean?",
    "home.sub": "Paste a Chinese conversation. Echo tells you what was really meant, and how to reply.",
    "home.label": "Chinese line or conversation",
    "home.ph": "Paste a conversation, or just one sentence.",
    "home.decode": "Decode",
    "home.ex1": "Not sure what to paste? Try an example",
    "home.exK": "Try this example",
    "home.ex2": "Or start somewhere else",
    "door.word.k": "Today's word",
    "door.word.d": "One phrase a day, with the reading people miss.",
    "door.roleplay.k": "Role-play",
    "door.roleplay.t": "Rehearse a reply",
    "door.roleplay.d": "One scene, three ways to answer, and what each one costs you.",
    "door.words.k": "My words",
    "door.words.t": "The phrases you kept",
    "door.words.d": "Everything you saved from a decode or a practice run.",
    "door.enter": "Enter →",

    /* 会话 */
    "side.new": "New chat",
    "side.hist": "History",
    "side.words": "My words",
    "side.practice": "Practice",
    "side.settings": "Settings",
    "side.note": "Saved in this browser only.",
    "hist.empty": "No conversations yet. Decode a line and it will appear here.",
    "hist.emptyAct": "Decode a line",
    "chat.newTitle": "New conversation",
    "chat.newMeta": "A line, or a whole exchange",
    "chat.untitled": "Untitled",
    "chat.back": "Decode",
    "chat.open": "Chats",
    "chat.confShort": "{n} confidence",
    "chat.delete": "Delete this conversation",
    "chat.label": "Message",
    "chat.ph": "Paste a line, or ask a follow-up…",
    "chat.send": "Send ↑",
    "chat.hint1": "<kbd>Enter</kbd> send · <kbd>Shift</kbd>+<kbd>Enter</kbd> for a new line",
    "chat.hint2": "Pasting a whole chat log works too.",
    "thread.latest": "Back to latest",
    "hist.del": "Delete conversation",
    "hist.tabAll": "All",
    "hist.tabSaved": "Saved",
    "hist.star": "Save this conversation",
    "hist.unstar": "Remove from saved",
    "hist.emptySaved": "No saved conversations yet. Tap the bookmark on a conversation to keep it here.",
    "hist.emptySavedAct": "Show all chats",
    "clip.open": "Reference another chat",
    "clip.titleChats": "Reference a chat",
    "clip.titleLines": "Pick a line",
    "clip.back": "Back",
    "clip.empty": "No other chats to reference yet. Start another chat first.",
    "clip.emptyLines": "No lines in this chat to reference.",
    "clip.max": "Up to 3 references",
    "clip.dup": "Already referenced",
    "clip.pickHint": "A line from another chat is read as context for this one.",
    "refs.bar": "Referencing {n}",
    "refs.remove": "Remove reference",
    "refs.from": "from {t}",
    "res.refsK": "Referenced",
    "new.lead": "What did they actually say?",
    "new.sub": "Paste a line below. It shows what it means and how to reply.",
    "new.try": "Or try one",
    "count.line": "{n} line",
    "count.lines": "{n} lines",

    /* 结果卡 */
    "res.core": "Core word: {w} · Target speaker: {who}",
    "who.them": "them",
    "who.you": "you",
    "res.scene": "Scene · {s}",
    "res.relation": "Relation · {r}",
    "res.who": "Other person · {w}",
    "res.twoReadings": "Two readings · low confidence",
    "res.confCorpus": "Corpus match",
    "res.confModel": "Model confidence",
    "res.literal": "Literal",
    "res.meant": "Meant",
    "res.tone": "Tone",
    "res.instead": "Instead",
    "res.sayIt": "Say it",
    "res.why": "Why",
    "res.follow": "Follow-up",
    "res.save": "Save word",
    "res.saved": "Saved ✓",
    "res.practise": "Practise →",
    "res.evidence": "corpus {id} · match {how} · relation {rel} · {src}",
    "res.evidenceExt": "external sentence · {src}",
    "res.extLine": "Model reading · not in the word list",
    "res.srcApi": "live model",
    "res.srcLocal": "local corpus",
    "res.noNote": "No extra note on this one.",

    /* 提问气泡 */
    "ask.leadLines": "{l} lines, {s} speakers. 「{w}」 is the line doing the work.",
    "ask.leadShort": "「{w}」 is short, so most of it is tone.",
    "ask.q": "I'm not sure who said it. What's the scene here?",
    "ask.hint": "For example: dorm roommates, a supervisor waiting on a draft.",
    "ask.orPh": "Or describe it…",
    "ask.send": "Send",
    "ask.skip": "Skip, just decode it (both readings shown)",
    "ask.needScene": "Pick a scene, or type one",
    "ask.scene": "Scene",
    "ask.pickPh": "Choose a scene",
    "ask.leadNext": "Got it: {a}. One more thing.",
    "ask.qRelation": "Who are they to you?",
    "ask.hintRelation": "For example: roommates, a supervisor and a junior.",
    "ask.relation": "Relation",
    "ask.pickPhRelation": "Choose the relation",
    "ask.qSpeaker": "And who said it?",
    "ask.hintSpeaker": "The same words read differently depending on who is speaking.",
    "ask.speaker": "Speaker",
    "ask.pickPhSpeaker": "Choose who said it",
    "ask.speakerSelf": "I said it",
    "ask.speakerOther": "They said it",
    "ask.qWho": "Who is the other person?",
    "ask.hintWho": "For example: roommate, classmate, supervisor, waiter.",
    "ask.who": "Other person",
    "ask.pickPhWho": "Choose who they are",
    "whoOpt.roommate": "Roommate",
    "whoOpt.classmate": "Classmate",
    "whoOpt.colleague": "Colleague",
    "whoOpt.boss": "Supervisor",
    "whoOpt.teacher": "Teacher",
    "whoOpt.family": "Family",
    "whoOpt.partner": "Partner",
    "whoOpt.staff": "Service staff",
    "whoOpt.stranger": "Stranger",
    "ask.needAnswer": "Pick one, or type your own",
    "ask.skippedLabel": "Skipped",

    /* 未知词 */
    "note.unknown": "I don't have this one in the local dictionary yet.",
    "note.unknown1": "Paste the lines around it: who spoke first, and what they were answering.",
    "note.unknown2": "With a whole exchange I can usually read the move even when the word is new.",

    /* 追问 */
    "follow.alsoIn": "Also heard in {s}: 「{zh}」, the same words with a different reading.",
    "follow.none": "Nothing more on this one",

    /* 每日词卡 */
    "word.title": "Today's word",
    "word.titleYesterday": "Yesterday's word",
    "word.titleOfDay": "Word of the day",
    "word.sub": "Nine at a time. Words that look plain read differently in each scene — tap a card to see what was meant.",
    "word.another": "Another nine",
    "word.count": "{n} of {total} words",
    "word.tapFlip": "Tap to flip",
    "word.tapFlipBack": "Tap to flip back",
    "word.means": "What it means",
    "word.inChat": "In a chat",
    "word.reviewTitle": "Review · {w}",
    "word.streak": "Streak {n} days",
    "word.streak1": "Streak {n} day",
    "word.typeK": "Word type",
    "word.typeNote0": "No definition on the front. That is the point: guess, then flip.",
    "word.typeNoteN": "The same words turn up in {n} places, and they don't read the same way in each.",
    "word.sideK": "Card side",
    "word.front": "Front",
    "word.back": "Back",
    "word.save": "Save",
    "word.saved": "Saved ✓",
    "word.share": "Share",
    "word.inContext": "See it in a conversation",
    "word.yesterday": "Yesterday's word",
    "word.flip": "Flip",
    "word.flipBack": "Flip back",
    "word.related": "Related phrases",
    "word.oneScene": "Only one scene recorded for this word so far.",
    "word.misread": "Read literally",
    "word.does": "What it does",
    "word.elsewhere": "Elsewhere",
    "word.general": "General",

    /* 练习目录 */
    "prac.title": "Choose a scene",
    "prac.sub": "Each scene is one awkward exchange. Pick a reply and see how it lands before you say it for real.",
    "prac.diff": "Difficulty {n}",
    "prac.meta": "{r} rounds · {o} ways each",
    "prac.draftMeta": "Draft · next is round {n} of {r}",
    "prac.start": "Start",
    "prac.continue": "Continue",
    "prac.draftToast": "Picked up your draft, round {n}",
    "prac.draftSaved": "Draft saved",

    /* 练习中 */
    "prac.you": "You",
    "prac.them": "Them",
    "prac.now": "Just now",
    "prac.goal": "Goal",
    "prac.roundK": "Round",
    "prac.roundN": "Round {n}",
    "prac.answered": "{n} / {r} answered",
    "prac.turn": "Your turn · round {n} of {r}",
    "prac.turnDone": "Round {n} of {r} · answered",
    "prac.end": "End practice",
    "prac.endNote": "Leaving mid-way saves a draft. You can pick it up from the scene list.",
    "prac.next": "Next round →",
    "prac.toRecap": "See the recap →",
    "prac.customLabel": "Your own reply",
    "prac.customPh": "Or say it in your own words… (≤100 characters)",
    "prac.send": "Send",
    "prac.hint": "Echo does not grade your Chinese. It shows what each line does to the other person.",
    "fb.notGraded": "not graded",
    "fb.better": "{n} line scores higher",
    "fb.betterN": "{n} lines score higher",
    "fb.best": "this is the best line here",
    "fb.own": "Your own words aren't graded. The line that scored highest here: 「{zh}」",

    /* 结算 */
    "recap.k": "Session complete · {scene} · {r} rounds",
    "recap.note": "Total = each scored round out of 5. Replies you wrote yourself are not counted.",
    "recap.round": "Round {n} · them: 「{zh}」",
    "recap.worked": "What worked",
    "recap.next": "What to try next",
    "recap.save": "+ Save",
    "recap.saved": "Saved ✓",
    "recap.workedItem": "Round {n}: {note}",
    "recap.stayed": "You stayed in the room. Leaving costs more than a clumsy line.",
    "recap.none": "Nothing to fix on this one. Play it again with a colder tone and see if it still holds.",
    "recap.verdictOwn": "You answered all {r} rounds in your own words. Those aren't scored, so read the notes below against them.",
    "recap.verdictOk": "{r} rounds, and each one stayed on the thing they were actually asking about.",
    "recap.log": "Save to my log",
    "recap.again": "Practise again",
    "recap.allScenes": "All scenes",
    "recap.logSaved": "Saved to your log",

    /* 我的词库 */
    "words.title": "My words",
    "words.sub": "Everything you saved, and what it cost you to learn it.",
    "words.searchLabel": "Search saved words",
    "words.searchPh": "Search a word or a line…",
    "words.filterAria": "Filter",
    "words.all": "All",
    "words.due": "Due",
    "words.fromChat": "From a chat",
    "words.fromPractice": "From practice",
    "words.srcChat": "From a chat",
    "words.srcWord": "Word card",
    "words.srcPractice": "From practice",
    "words.srcReview": "From review",
    "words.remove": "Remove",
    "words.emptyFilter": "Nothing matches this filter.",
    "words.emptyNone": "Nothing saved yet.",
    "words.emptyFilterHint": "Try another filter.",
    "words.emptyNoneHint": "Save a word from a decode, or from a practice recap.",
    "words.emptyActWord": "See today's cards",
    "words.emptyActClear": "Clear search and filters",
    "stat.streak": "Day streak",
    "stat.decoded": "Lines decoded",
    "stat.practice": "Practice runs",
    "stat.saved": "Saved words",
    "due.k": "Due for review",
    "due.v": "{n} words today",
    "due.v1": "{n} word today",
    "due.all": "All caught up",
    "due.review": "Review →",
    "due.random": "Review random words",
    /* 复习队列 */
    "rev.title": "Review · {i} / {n}",
    "rev.exit": "Exit",
    "rev.kicker": "Read the scene. Write your reply.",
    "rev.leadK": "Context",
    "rev.hint": "Hint: literally, “{h}”.",
    "rev.show": "Show",
    "rev.notYet": "Not yet",
    "rev.gotIt": "Got it",
    "rev.seeInUse": "See it in a conversation",
    "rev.hideUse": "Hide",
    "rev.requeued": "Back at the end of this round",
    "rev.next": "Next",
    "rev.emptyTitle": "Nothing due right now",
    "rev.emptySub": "Come back in a day or two, or save more lines from a chat.",
    "rev.emptyAct": "Back to My words",
    "rev.sumTitle": "Round finished",
    "rev.sumSub": "How this round went.",
    "rev.sumGot": "Got it",
    "rev.sumNot": "Not yet",
    "rev.sumBack": "Back to My words",
    "rev.sumAgain": "Another round",
    "rev.sampleK": "How it's used",
    "rev.sampleYouK": "The other line",
    "rev.replyK": "A reply that works",
    "rev.blankAria": "Hidden answer",
    "rev.footNote": "Miss it and you get one more door: see it in a conversation.",
    "rev.sayYou": "You",
    "rev.sayThem": "They",
    "rev.askReply": "Your reply — try to use 「{w}」",
    "rev.askPred": "How might they reply? Try using 「{w}」",
    "rev.askLine": "Say it with 「{w}」",
    "rev.askHear": "How would you reply to this line?",
    "rev.replyPh": "Write it in Chinese…",
    "rev.gradeBtn": "Score my reply",
    "rev.grading": "Scoring…",
    "rev.gradeK": "Model score",
    "rev.yourK": "You wrote",
    "rev.sumAvg": "Avg score",
    "log.k": "Practice log",
    "log.free": "free reply",
    "log.none": "No practice runs yet.",
    "log.open": "Open practice →",
    "setCard.k": "Settings & data",
    "setCard.v": "Interface · display · review · data",
    "setCard.open": "Open settings →",

    /* 设置页（版式照设计稿：Language / Display / Review / Data） */
    "set.sub": "Data stays in this browser only. Nothing is uploaded to a server.",
    "set.grpLang": "Language",
    "set.grpDisplay": "Display",
    "set.grpReview": "Review",
    "set.grpData": "Data",
    "set.uiL": "Interface",
    "set.teachL": "Explanations",
    "set.exTrans": "Example translations",
    "set.pinyin": "Pinyin",
    "set.size": "Letter size",
    "set.motion": "Motion",
    "set.limit": "Cards per round",
    "set.offline": "Offline demo mode",
    "set.offlineNote": "Switch it on by hand at the defence.",
    "set.export": "Export as JSON",
    "set.import": "Import from JSON",
    "set.exportBtn": "Download",
    "set.importBtn": "Choose file",
    "set.clearK": "Clear local data",
    "set.clearNote": "Words, records and settings are all deleted. This cannot be undone.",
    "set.clearBtn": "Clear all data",
    "set.on": "On",
    "set.off": "Off",
    "set.hover": "On hover",
    "set.reduced": "Reduced",
    "set.offlineBadge": "Offline demo",
    "set.offlineOn": "Offline demo mode on",
    "set.offlineOff": "Offline demo mode off",
    "set.exportOk": "Backup downloaded",
    "set.exportFail": "Download is blocked here",
    "set.importOk": "Backup imported",
    "set.importBad": "That file is not an Echo backup",
    "set.importReadFail": "Could not read that file",
    "set.importConfirm": "Importing replaces the data on this device. Continue?",

    /* 页脚与提示 */
    "foot.note": "Echo's readings are prompts for thinking, not standard answers.",
    "foot.brand": "Chuyan Project · prototype",
    "time.now": "just now",
    "time.min": "{n} min ago",
    "time.hour": "{n} hours ago",
    "time.yesterday": "yesterday",
    "toast.copied": "Link copied",
    "toast.wordCopied": "Word copied",
    "toast.copyFail": "Could not copy",
    "toast.noCopy": "Copy is not available in this browser",
    "toast.removed": "Removed from my words",
    "toast.saved": "Saved to my words",
    "toast.noSpeak": "This browser cannot speak",
    "toast.deleted": "Conversation deleted",
    "toast.cleared": "Local data cleared",
    "toast.undo": "Undo",
  },

  /* ---------------- 中文 ---------------- */
  zh: {
    "doc.title": "Echo · 弦外之音",

    "nav.aria": "板块",
    "nav.decode": "解码",
    "nav.word": "词卡",
    "nav.practice": "练习",
    "nav.words": "我的词库",

    "set.open": "设置",
    "set.title": "设置",
    "set.ui": "界面语言",
    "set.uiNote": "菜单、按钮和说明文字用这个语言。",
    "set.teach": "讲解语言",
    "set.teachNote": "讲解、点评和例句用这个语言。",
    "set.storage": "本地数据",
    "set.storageNote": "会话和收藏的词只存在这台浏览器里，不会上传。",
    "set.clear": "清空本地数据",
    "set.clearConfirm": "清空这台设备上的全部会话、词库、记录和设置？清空后无法恢复。",
    "set.save": "保存",
    "set.savedToast": "设置已保存",
    "set.applyNote": "改完点「保存」后才生效。",
    "set.helpTitle": "收藏与复习规则",
    "set.help1": "词库只收你主动存的词：解码结果里的「存词」、词卡背面的「存词」，以及练习复盘里的保存。",
    "set.help2": "存下或上次复习满 2 天后，这个词进入「待复习」。",
    "set.help3": "点「复习」会打开等得最久的那个待复习词卡，并记一次复习。",
    "set.help4": "清空本地数据只删这台浏览器里的会话、收藏和统计。",
    "pop.close": "关闭",

    "resume.label": "接着上次看",
    "resume.btn": "继续",
    "resume.share": "分享",
    "resume.meta": "· {t}解码",
    "home.title": "他们说了这句话。到底什么意思？",
    "home.sub": "粘一段中文对话，Echo 告诉你这句话真正的意思，以及可以怎么回。",
    "home.label": "中文句子或对话",
    "home.ph": "粘一段对话，或者只写一句。",
    "home.decode": "解码",
    "home.ex1": "不知道粘什么？先试一个例子",
    "home.exK": "试这个例子",
    "home.ex2": "或者从别处开始",
    "door.word.k": "今日词卡",
    "door.word.d": "一天一个词，带上常被漏掉的那层意思。",
    "door.roleplay.k": "角色扮演",
    "door.roleplay.t": "先把回话练一遍",
    "door.roleplay.d": "一个场景，三种回法，各自要付什么代价。",
    "door.words.k": "我的词库",
    "door.words.t": "你留下的那些词",
    "door.words.d": "解码和练习里存下的都在这里。",
    "door.enter": "进入 →",

    "side.new": "新会话",
    "side.hist": "历史",
    "side.words": "我的词库",
    "side.practice": "练习",
    "side.settings": "设置",
    "side.note": "只存在这台浏览器。",
    "hist.empty": "还没有会话。解码一句，就会出现在这里。",
    "hist.emptyAct": "去解码一句",
    "chat.newTitle": "新会话",
    "chat.newMeta": "一句，或者一整段对话",
    "chat.untitled": "未命名",
    "chat.back": "解码",
    "chat.open": "会话",
    "chat.confShort": "可信度 {n}",
    "chat.delete": "删除这条会话",
    "chat.label": "消息",
    "chat.ph": "粘一句话，或者接着追问…",
    "chat.send": "发送 ↑",
    "chat.hint1": "<kbd>Enter</kbd> 发送 · <kbd>Shift</kbd>+<kbd>Enter</kbd> 换行",
    "chat.hint2": "整段聊天记录也能粘。",
    "thread.latest": "回到最新",
    "hist.del": "删除会话",
    "hist.tabAll": "全部",
    "hist.tabSaved": "收藏",
    "hist.star": "收藏这条会话",
    "hist.unstar": "取消收藏",
    "hist.emptySaved": "还没有收藏的会话。点会话右边的书签就能收藏。",
    "hist.emptySavedAct": "查看全部会话",
    "clip.open": "引用其他会话",
    "clip.titleChats": "选择要引用的会话",
    "clip.titleLines": "选一句引用",
    "clip.back": "返回",
    "clip.empty": "还没有别的会话可以引用。先开一个新会话聊一句。",
    "clip.emptyLines": "这条会话里没有可引用的句子。",
    "clip.max": "最多引用 3 段",
    "clip.dup": "这段已经引用过了",
    "clip.pickHint": "从别的会话引用的句子，会当作这一句的上下文一起读。",
    "refs.bar": "已引用 {n} 段",
    "refs.remove": "移除引用",
    "refs.from": "来自 {t}",
    "res.refsK": "引用",
    "new.lead": "对方到底什么意思？",
    "new.sub": "把原话贴到下面，会告诉你它的意思该怎么回。",
    "new.try": "或者点一句试试",
    "count.line": "{n} 句",
    "count.lines": "{n} 句",

    "res.core": "核心词：{w} · 说话人：{who}",
    "who.them": "对方",
    "who.you": "你",
    "res.scene": "场景 · {s}",
    "res.relation": "关系 · {r}",
    "res.who": "对方 · {w}",
    "res.twoReadings": "两种读法 · 置信度低",
    "res.confCorpus": "语料匹配度",
    "res.confModel": "模型置信度",
    "res.literal": "字面",
    "res.meant": "真意",
    "res.tone": "语气",
    "res.instead": "可以这样回",
    "res.sayIt": "读出来",
    "res.why": "依据",
    "res.follow": "追问",
    "res.save": "存词",
    "res.saved": "已存 ✓",
    "res.practise": "去练习 →",
    "res.evidence": "语料 {id} · 匹配 {how} · 关系 {rel} · {src}",
    "res.evidenceExt": "语料外句子 · {src}",
    "res.extLine": "模型解读 · 语料外句子",
    "res.srcApi": "模型",
    "res.srcLocal": "本地语料",
    "res.noNote": "这一条没有更多说明。",

    "ask.leadLines": "{l} 句，{s} 个人在说。「{w}」 是关键的那句。",
    "ask.leadShort": "「{w}」 很短，大半意思在语气里。",
    "ask.q": "不确定是谁说的。这是什么场景？",
    "ask.hint": "比如：宿舍室友，导师在等稿子。",
    "ask.orPh": "或者自己描述…",
    "ask.send": "发送",
    "ask.skip": "跳过，直接解码（两种读法都给出）",
    "ask.needScene": "选一个场景，或者自己写一个",
    "ask.scene": "场景",
    "ask.pickPh": "选择场景",
    "ask.leadNext": "记下了：{a}。再确认一件事。",
    "ask.qRelation": "对方和你是什么关系？",
    "ask.hintRelation": "比如：同宿舍室友，上级和下属。",
    "ask.relation": "关系",
    "ask.pickPhRelation": "选择关系",
    "ask.qSpeaker": "这句话是谁说的？",
    "ask.hintSpeaker": "同一句话，说的人和听的人读法可能不一样。",
    "ask.speaker": "说话人",
    "ask.pickPhSpeaker": "选择说话人",
    "ask.speakerSelf": "我说的",
    "ask.speakerOther": "对方说的",
    "ask.qWho": "对方是谁？",
    "ask.hintWho": "比如：室友、同学、导师、服务员。",
    "ask.who": "对方身份",
    "ask.pickPhWho": "选择对方身份",
    "whoOpt.roommate": "室友",
    "whoOpt.classmate": "同学",
    "whoOpt.colleague": "同事",
    "whoOpt.boss": "领导",
    "whoOpt.teacher": "老师",
    "whoOpt.family": "家人",
    "whoOpt.partner": "情侣",
    "whoOpt.staff": "服务员",
    "whoOpt.stranger": "陌生人",
    "ask.needAnswer": "选一个，或者自己写",
    "ask.skippedLabel": "已跳过",

    "note.unknown": "本地词表里还没有这一句。",
    "note.unknown1": "把前后几句一起粘上：谁先开口，在回应什么。",
    "note.unknown2": "给我一整段对话，就算有生词，通常也能读出对方在做什么。",

    "follow.alsoIn": "在 {s} 也听过：「{zh}」，同样的话，另一层读法。",
    "follow.none": "这一条没有更多内容",

    "word.title": "今日词卡",
    "word.titleYesterday": "昨天的词",
    "word.titleOfDay": "当日词卡",
    "word.sub": "一次九张。看着普通的词，在不同场景里读法不一样。点卡片翻面看真意。",
    "word.another": "再换九张",
    "word.count": "这一批 {n} 张 · 共 {total} 词",
    "word.tapFlip": "点一下翻面",
    "word.tapFlipBack": "点一下翻回来",
    "word.means": "它是什么意思",
    "word.inChat": "放进对话",
    "word.reviewTitle": "复习 · {w}",
    "word.streak": "连续 {n} 天",
    "word.streak1": "连续 {n} 天",
    "word.typeK": "词的类型",
    "word.typeNote0": "正面不给释义，这就是重点：先猜，再翻。",
    "word.typeNoteN": "同样这几个词出现在 {n} 个场景里，每个场景的读法都不一样。",
    "word.sideK": "卡面",
    "word.front": "正面",
    "word.back": "背面",
    "word.save": "收藏",
    "word.saved": "已收藏 ✓",
    "word.share": "分享",
    "word.inContext": "放进对话里看",
    "word.yesterday": "昨天的词",
    "word.flip": "翻面",
    "word.flipBack": "翻回来",
    "word.related": "相关说法",
    "word.oneScene": "这个词目前只记了一个场景。",
    "word.misread": "字面读法",
    "word.does": "实际作用",
    "word.elsewhere": "别处",
    "word.general": "通用",

    "prac.title": "选一个场景",
    "prac.sub": "每个场景都是一次有点尴尬的对话。先选一句回话，看看会落成什么样，再去真说。",
    "prac.diff": "难度 {n}",
    "prac.meta": "{r} 轮 · 每轮 {o} 种回法",
    "prac.draftMeta": "有草稿 · 下一步第 {n} / {r} 轮",
    "prac.start": "开始",
    "prac.continue": "接着练",
    "prac.draftToast": "接着上次的草稿，第 {n} 轮",
    "prac.draftSaved": "草稿已存",

    "prac.you": "你",
    "prac.them": "对方",
    "prac.now": "刚刚",
    "prac.goal": "目标",
    "prac.roundK": "轮次",
    "prac.roundN": "第 {n} 轮",
    "prac.answered": "已答 {n} / {r}",
    "prac.turn": "轮到你了 · 第 {n} / {r} 轮",
    "prac.turnDone": "第 {n} / {r} 轮 · 已回答",
    "prac.end": "结束练习",
    "prac.endNote": "中途离开会存一份草稿，回场景目录能接着练。",
    "prac.next": "下一轮 →",
    "prac.toRecap": "看复盘 →",
    "prac.customLabel": "你的回话",
    "prac.customPh": "或者用你自己的话说…（100 字以内）",
    "prac.send": "发送",
    "prac.hint": "Echo 不评判你的中文，只显示每种回法会让对方怎么感受。",
    "fb.notGraded": "不评分",
    "fb.better": "还有 {n} 句分更高",
    "fb.betterN": "还有 {n} 句分更高",
    "fb.best": "这是这里最好的一句",
    "fb.own": "自己写的话不评分。这里分最高的一句：「{zh}」",

    "recap.k": "练习完成 · {scene} · {r} 轮",
    "recap.note": "总分按每轮 5 分折算。自己写的回话不计分。",
    "recap.round": "第 {n} 轮 · 对方：「{zh}」",
    "recap.worked": "做得好的",
    "recap.next": "下一轮可以这么说",
    "recap.save": "+ 存",
    "recap.saved": "已存 ✓",
    "recap.workedItem": "第 {n} 轮：{note}",
    "recap.stayed": "你留在了这个对话里。比起一句笨拙的话，转身走掉的代价更大。",
    "recap.none": "这一条没有要改的。用更冷的语气再练一遍，看还能不能成立。",
    "recap.verdictOwn": "{r} 轮都是你自己写的话，不计分，所以对着下面的点评看。",
    "recap.verdictOk": "{r} 轮下来，每一次都回到了对方真正在问的那件事。",
    "recap.log": "存进练习记录",
    "recap.again": "再练一遍",
    "recap.allScenes": "全部场景",
    "recap.logSaved": "已存进练习记录",

    "words.title": "我的词库",
    "words.sub": "你存下的全部，以及当时为它绕的弯路。",
    "words.searchLabel": "搜索收藏的词",
    "words.searchPh": "搜一个词或一句话…",
    "words.filterAria": "筛选",
    "words.all": "全部",
    "words.due": "待复习",
    "words.fromChat": "来自对话",
    "words.fromPractice": "来自练习",
    "words.srcChat": "来自对话",
    "words.srcWord": "词卡",
    "words.srcPractice": "来自练习",
    "words.srcReview": "来自复习",
    "words.remove": "移除",
    "words.emptyFilter": "没有符合筛选的词。",
    "words.emptyNone": "还没有收藏。",
    "words.emptyFilterHint": "换个筛选试试。",
    "words.emptyNoneHint": "在解码结果或练习复盘里存一个词。",
    "words.emptyActWord": "看今日词卡",
    "words.emptyActClear": "清空搜索和筛选",
    "stat.streak": "连续天数",
    "stat.decoded": "解码句数",
    "stat.practice": "练习次数",
    "stat.saved": "收藏词数",
    "due.k": "待复习",
    "due.v": "今天 {n} 个词",
    "due.v1": "今天 {n} 个词",
    "due.all": "都复习过了",
    "due.review": "复习 →",
    "due.random": "随机复习",
    /* 复习队列 */
    "rev.title": "复习 · {i} / {n}",
    "rev.exit": "退出",
    "rev.kicker": "看语境，写一句你会怎么回",
    "rev.leadK": "语境",
    "rev.hint": "提示：字面上是「{h}」。",
    "rev.show": "显示",
    "rev.notYet": "还没记牢",
    "rev.gotIt": "记住了",
    "rev.seeInUse": "看它在对话里怎么用",
    "rev.hideUse": "收起",
    "rev.requeued": "已放回本轮队尾",
    "rev.next": "下一张",
    "rev.emptyTitle": "现在没有到期要复习的词",
    "rev.emptySub": "过一两天再来，或者先去对话里多存几句。",
    "rev.emptyAct": "回我的词库",
    "rev.sumTitle": "这一轮复习完了",
    "rev.sumSub": "这一轮的结果。",
    "rev.sumGot": "记住了",
    "rev.sumNot": "还没记牢",
    "rev.sumBack": "回到词库",
    "rev.sumAgain": "再来一轮",
    "rev.sampleK": "在对话里怎么用",
    "rev.sampleYouK": "对方那句",
    "rev.replyK": "可以这样回",
    "rev.blankAria": "答案已遮住",
    "rev.footNote": "答错时会多给一个入口：看它在对话里怎么用。",
    "rev.sayYou": "你",
    "rev.sayThem": "对方",
    "rev.askReply": "你的回复（试着用上「{w}」）",
    "rev.askPred": "对方可能会怎么回？试着用上「{w}」",
    "rev.askLine": "用「{w}」说一句",
    "rev.askHear": "这句你会怎么回？",
    "rev.replyPh": "用中文写一句…",
    "rev.gradeBtn": "给我的回复打分",
    "rev.grading": "打分中…",
    "rev.gradeK": "模型打分",
    "rev.yourK": "你写的",
    "rev.sumAvg": "平均分",
    "log.k": "练习记录",
    "log.free": "自写回话",
    "log.none": "还没有练习记录。",
    "log.open": "去做练习 →",
    "setCard.k": "设置与数据",
    "setCard.v": "界面 · 显示 · 复习 · 数据",
    "setCard.open": "打开设置 →",

    /* 设置页 */
    "set.sub": "数据只保存在这台设备的浏览器里，不上传任何服务器。",
    "set.grpLang": "语言",
    "set.grpDisplay": "显示",
    "set.grpReview": "复习",
    "set.grpData": "数据",
    "set.uiL": "界面语言",
    "set.teachL": "讲解语言",
    "set.exTrans": "例句翻译",
    "set.pinyin": "拼音",
    "set.size": "字母",
    "set.motion": "动效",
    "set.limit": "每轮上限",
    "set.offline": "离线演示模式",
    "set.offlineNote": "答辩现场可手动开启",
    "set.export": "导出为 JSON",
    "set.import": "从 JSON 导入",
    "set.exportBtn": "下载",
    "set.importBtn": "选择文件",
    "set.clearK": "清除本地数据",
    "set.clearNote": "词库、记录、设置全部删除，不可恢复",
    "set.clearBtn": "清空全部数据",
    "set.on": "开",
    "set.off": "关",
    "set.hover": "悬停",
    "set.reduced": "减弱",
    "set.offlineBadge": "离线演示",
    "set.offlineOn": "已开启离线演示模式",
    "set.offlineOff": "已关闭离线演示模式",
    "set.exportOk": "备份已导出",
    "set.exportFail": "这个环境下载不了文件",
    "set.importOk": "备份已导入",
    "set.importBad": "这个文件不是 Echo 的备份",
    "set.importReadFail": "文件读不出来",
    "set.importConfirm": "导入会覆盖这台设备上现有的数据，继续吗？",

    "foot.note": "Echo 的解释只用来帮你想，不是标准答案。",
    "foot.brand": "雏雁立项 · 原型",
    "time.now": "刚刚",
    "time.min": "{n} 分钟前",
    "time.hour": "{n} 小时前",
    "time.yesterday": "昨天",
    "toast.copied": "链接已复制",
    "toast.wordCopied": "词已复制",
    "toast.copyFail": "复制失败",
    "toast.noCopy": "这个浏览器不支持复制",
    "toast.removed": "已从词库移除",
    "toast.saved": "已存进词库",
    "toast.noSpeak": "这个浏览器不能朗读",
    "toast.deleted": "会话已删除",
    "toast.cleared": "本地数据已清空",
    "toast.undo": "撤销",
  },
};

/* 讲解语言：语言名按各自的写法，不随界面语言翻译 */
const LANGS = {
  en: { label: "English" },
  zh: { label: "中文" },
  ja: { label: "日本語" },
};

/* 界面语言：只有中英。日语界面缺一整套文案，先不进设置 */
const UI_LANGS = {
  en: { label: "English" },
  zh: { label: "中文" },
};

const DEFAULT_UI = "en";
const DEFAULT_TEACH = "en";

/* 存本地偏好。file:// 下个别浏览器会禁用 localStorage，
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
if (!UI[uiLang]) uiLang = DEFAULT_UI;
if (!LANGS[teachLang]) teachLang = DEFAULT_TEACH;

/* URL 参数可覆盖：?ui=zh&teach=en，方便演示时直接切 */
/* 参数照旧读：URLSearchParams 在极旧内核里可能没有，
   缺了就当成没有参数，页面照常跑 */
const params = (function () {
  try {
    return new URLSearchParams(location.search);
  } catch (e) {
    return { get: function () { return null; } };
  }
})();
if (params.get("ui") && UI[params.get("ui")]) uiLang = params.get("ui");
if (params.get("teach") && LANGS[params.get("teach")]) teachLang = params.get("teach");
/* 链接里只给了 ?ui=zh、且没手动选过讲解语言时，讲解跟着界面走，
   否则演示时界面中文、讲解英文，看着像没生效 */
else if (params.get("ui") && !lsGet("echo.teachLang", null) && LANGS[uiLang]) teachLang = uiLang;

/* 当前界面语言的取词函数；缺词时回落到英语，不会显示 undefined。
   第二个参数可选，用来填 {占位符}：t("prac.turn", { n: 1, r: 3 })
   数字不写在文案里，否则每种语言都要背一套格式 */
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

/* Object.values 是 ES2017，旧内核里没有；取第一个值手写一遍 */
function firstValue(obj) {
  const keys = Object.keys(obj);
  for (let i = 0; i < keys.length; i += 1) {
    if (obj[keys[i]] !== undefined) return obj[keys[i]];
  }
  return "";
}

/* 从"按语言分键"的对象里取当前教学语言的内容，
   缺该语言时回落到英语（新增语言时最重要的一条保险） */
function pick(obj) {
  if (!obj) return "";
  if (typeof obj === "string") return obj;
  return obj[teachLang] !== undefined
    ? obj[teachLang]
    : obj.en !== undefined
    ? obj.en
    : firstValue(obj);
}

/* 界面语言版本的 pick：语料里的场景名、关系名跟界面走 */
function uiPick(obj) {
  if (!obj) return "";
  if (typeof obj === "string") return obj;
  return obj[uiLang] !== undefined
    ? obj[uiLang]
    : obj.en !== undefined
    ? obj.en
    : obj.zh !== undefined
    ? obj.zh
    : firstValue(obj);
}

/* 某条内容目前有哪些教学语言可选（讲解语言分段控件用） */
function availableTeachLangs(items) {
  const set = new Set();
  items.forEach((it) => {
    if (it.content) Object.keys(it.content).forEach((k) => set.add(k));
  });
  const avail = Object.keys(LANGS).filter((k) => set.has(k));
  return avail.length ? avail : ["en"];
}

/* 把 data-i18n 系列属性写进 DOM。切界面语言后调用一次即可，
   不必在每个渲染函数里重复接文案。
   data-i18n      纯文本（textContent）
   data-i18n-html 含标签的文案（<kbd>、<br>）
   data-i18n-ph   placeholder
   data-i18n-aria aria-label
   data-i18n-title title */
function applyI18n(root) {
  const scope = root || document;
  scope.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  scope.querySelectorAll("[data-i18n-html]").forEach((el) => {
    el.innerHTML = t(el.dataset.i18nHtml);
  });
  scope.querySelectorAll("[data-i18n-ph]").forEach((el) => {
    el.setAttribute("placeholder", t(el.dataset.i18nPh));
  });
  scope.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    el.setAttribute("aria-label", t(el.dataset.i18nAria));
  });
  scope.querySelectorAll("[data-i18n-title]").forEach((el) => {
    el.setAttribute("title", t(el.dataset.i18nTitle));
  });
  document.documentElement.lang = uiLang === "zh" ? "zh-CN" : "en";
  document.title = t("doc.title");
}
