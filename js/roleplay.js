/* =========================================================
   Echo · 角色扮演剧本（8 场景 × 3 轮）
   ---------------------------------------------------------
   为什么不写进 data.js：data.js 顶部标着「自动生成」，
   语料同步脚本哪天重跑会把这里覆盖掉。剧本是手写内容，
   单独一个文件，改文案只动这一处。

   一条选项的结构：
     zh / en      这句话本身（界面语言固定英文，中文是题目原文）
     score        1–5，按「这句话在中文里会被听成什么」打分
     note.en/zh   这一轮为什么是这个分（一两句，别写成长篇）

   note 没有 ja：日语界面回落英文，补齐之前不对外演示日文版。
   ========================================================= */
const SCENES = [
  {
    id: "roommate",
    diff: 2,
    icon: "bed",
    label: { en: "Roommates", zh: "宿舍沟通", ja: "ルームメイト" },
    brief: {
      en: {
        you: "An international student, two months into the dorm.",
        them: "A Chinese roommate, same major, on good terms.",
        now: "They want their desk back. You did leave your things there.",
        goal: "Fix the thing without making it a fight.",
      },
      zh: {
        you: "留学生，住进宿舍两个月。",
        them: "同专业的中国室友，关系还行。",
        now: "对方想把桌子要回去，东西确实是你放的。",
        goal: "把事解决掉，别弄成一场架。",
      },
    },
    rounds: [
      {
        line: { zh: "你东西怎么放我桌上了？", en: "Why is your stuff on my desk?" },
        options: [
          {
            zh: "不是我放的，你别乱说。",
            en: "I didn't put it there — don't accuse me.",
            score: 1,
            note: {
              en: "Denying first turns a small annoyance into a fight. Chinese speakers usually fix the thing first and argue about fault later.",
              zh: "先反驳，小事会升级成争执。中文里通常先处理事，再谈责任。",
            },
          },
          {
            zh: "啊对不起，我马上收走。",
            en: "Sorry — I'll clear it right away.",
            score: 5,
            note: {
              en: "Acknowledge, then act. What they want is the desk back, not your confession.",
              zh: "承认加行动最稳。对方要的往往不是你认错，而是桌子空出来。",
            },
          },
          {
            zh: "放一下怎么了？",
            en: "What's the big deal? It's only for a bit.",
            score: 1,
            note: {
              en: "Treating their request as a provocation. In Chinese this line lands almost like a challenge.",
              zh: "把对方的诉求当挑衅，矛盾会直接升温。这句几乎是下战书。",
            },
          },
        ],
      },
      {
        line: {
          zh: "算了算了，我也不是非得用这张桌子。",
          en: "Forget it. It's not like I have to use this desk.",
        },
        options: [
          {
            zh: "那就好，我还以为你生气了。",
            en: "Good — I thought you were angry.",
            score: 1,
            note: {
              en: "Taking the retraction at face value. 「算了」 closes the topic, it does not mean the annoyance is gone.",
              zh: "把台阶当真了。「算了」是收话题，不是不介意。",
            },
          },
          {
            zh: "我知道你还是介意的。东西我现在收，以后不放你这边。",
            en: "I know you do mind. I'm clearing it now and I won't use your side again.",
            score: 5,
            note: {
              en: "Reads the retraction, then removes the thing that caused it. Most Chinese speakers will relax at this point.",
              zh: "听出退让背后的介意，再把事本身解决掉。多数人到这一步就松了。",
            },
          },
          {
            zh: "你别客气，随便说。",
            en: "Don't be polite with me — just say it.",
            score: 3,
            note: {
              en: "Invites honesty but leaves the desk occupied. The polite exit stays open, so nothing changes.",
              zh: "请对方直说，但东西还占着桌子。客气的出口留在这儿，事情没变。",
            },
          },
        ],
      },
      {
        line: {
          zh: "以后你要真没地儿放，跟我说一声就行。",
          en: "Next time you're out of space, just tell me.",
        },
        options: [
          {
            zh: "好，不会再有下次了。",
            en: "Sure — there won't be a next time.",
            score: 3,
            note: {
              en: "An absolute promise nobody can keep. It sounds good and quietly raises the stakes.",
              zh: "绝对化的承诺没人守得住。听着漂亮，实际把赌注抬高了。",
            },
          },
          {
            zh: "行，那我先问你。你想用我这边也直接说。",
            en: "Deal — I'll ask first. And say it straight if you want my side too.",
            score: 5,
            note: {
              en: "Makes the rule mutual. The relationship stays level instead of you owing them one.",
              zh: "把规矩做成双向的，关系是平的，不是你欠他一次。",
            },
          },
          {
            zh: "嗯嗯，知道了知道了。",
            en: "Yeah yeah, got it.",
            score: 1,
            note: {
              en: "Repeating 「知道了」 is how Chinese speakers signal impatience. It reads as brushing them off.",
              zh: "叠字「知道了知道了」在中文里是显不耐烦，等于把人打发了。",
            },
          },
        ],
      },
    ],
  },

  {
    id: "supervisor",
    diff: 3,
    icon: "cap",
    label: { en: "Your supervisor", zh: "导师办公室", ja: "指導教員" },
    brief: {
      en: {
        you: "First-year student, third draft of the same report.",
        them: "A supervisor who has already asked twice.",
        now: "They ask when the report will be ready.",
        goal: "Give a date you can actually hold.",
      },
      zh: {
        you: "大一，同一份报告改到第三稿。",
        them: "已经问过两次的指导老师。",
        now: "对方问报告什么时候能交。",
        goal: "给一个真能兑现的日期。",
      },
    },
    rounds: [
      {
        line: { zh: "这个报告，你什么时候能给我？", en: "When can you get me that report?" },
        options: [
          {
            zh: "我尽快。",
            en: "As soon as I can.",
            score: 1,
            note: {
              en: "「尽快」 often reads as “no plan”. A supervisor hears a question mark, not a promise.",
              zh: "「尽快」常被理解成没有计划。老师听到的是问号，不是承诺。",
            },
          },
          {
            zh: "这周五之前给您，可以吗？",
            en: "By Friday — does that work?",
            score: 5,
            note: {
              en: "A date plus a check. This is the answer they were asking for.",
              zh: "给日期再问一句，这正是对方要的答案。",
            },
          },
          {
            zh: "不知道，看情况吧。",
            en: "I don't know — depends how it goes.",
            score: 1,
            note: {
              en: "Third draft, third vague answer. This is what makes a supervisor start chasing you.",
              zh: "第三稿还说看情况，老师接下来就会追着你要。",
            },
          },
        ],
      },
      {
        line: { zh: "周五啊……那你这周还有别的事吗？", en: "Friday… do you have anything else this week?" },
        options: [
          {
            zh: "没有，我全部时间都放这个报告上。",
            en: "Nothing. All my time goes to this report.",
            score: 3,
            note: {
              en: "Over-promising. Either it reads as bravado or as having nothing else on.",
              zh: "过度承诺。听着像逞强，也像你手上没别的事。",
            },
          },
          {
            zh: "有两节课，但报告排第一。周三我先发前半部分给您看。",
            en: "Two classes, but the report comes first. I'll send you the first half on Wednesday.",
            score: 5,
            note: {
              en: "Honest about the load and adds a checkpoint. The date instantly looks more believable.",
              zh: "坦白负荷，再加一个中间节点。日期一下子就可信了。",
            },
          },
          {
            zh: "有一点，不过我能挤出来。",
            en: "A bit, but I can squeeze it in.",
            score: 2,
            note: {
              en: "Vague and slightly defensive. They hear “probably not Friday”.",
              zh: "含糊又带点辩解，对方听到的是「周五大概不行」。",
            },
          },
        ],
      },
      {
        line: {
          zh: "行，那你先给我看前半部分。别到时候又是一整份要重写。",
          en: "Fine — send me the first half. I don't want another full rewrite.",
        },
        options: [
          {
            zh: "不会的，这次一定一次过。",
            en: "It won't be — this one's right first time.",
            score: 2,
            note: {
              en: "A promise about the future, which is exactly what they no longer trust.",
              zh: "对未来的保证，恰恰是对方已经不信的东西。",
            },
          },
          {
            zh: "好，周三发您，您标出要改的地方我再动。",
            en: "Okay. Wednesday, then — mark what needs changing and I'll work from that.",
            score: 5,
            note: {
              en: "Accepts the review loop instead of arguing with it.",
              zh: "接受改稿流程，不跟流程较劲。",
            },
          },
          {
            zh: "那我干脆等写完再一起给您。",
            en: "Then I'll just send the whole thing when it's done.",
            score: 1,
            note: {
              en: "Removes the checkpoint they just asked for. This reads as avoiding review.",
              zh: "把对方刚提的节点取消了，听着像在躲检查。",
            },
          },
        ],
      },
    ],
  },

  {
    id: "goodbye",
    diff: 2,
    icon: "cup",
    label: { en: "Saying goodbye", zh: "改天请你", ja: "また今度" },
    brief: {
      en: {
        you: "A friend they see twice a year.",
        them: "A classmate already walking away.",
        now: "They say 「改天一起吃饭」 and keep walking.",
        goal: "Be warm without promising a date you cannot keep.",
      },
      zh: {
        you: "一年见两次的朋友。",
        them: "已经在往外走的同学。",
        now: "对方说「改天一起吃饭」，脚步没停。",
        goal: "客气到位，又别许下兑不了的约。",
      },
    },
    rounds: [
      {
        line: { zh: "改天一起吃饭啊！", en: "Let's get food sometime!" },
        options: [
          {
            zh: "好啊，那什么时候？",
            en: "Sure — when?",
            score: 2,
            note: {
              en: "Pinning a date on a line that was not offering one. In Chinese this is the classic way to make a goodbye awkward.",
              zh: "对一句客套追问日期，是中文告别里最典型的尴尬来源。",
            },
          },
          {
            zh: "好啊，你先忙，有空叫我。",
            en: "Sounds good — you're busy, message me when you're free.",
            score: 5,
            note: {
              en: "Warm, and hands the timing back to them without demanding it.",
              zh: "有温度，把时间交回给对方，不逼。",
            },
          },
          {
            zh: "你是不是其实不想见我？",
            en: "You don't actually want to see me, do you?",
            score: 1,
            note: {
              en: "Treats a courtesy as a promise, then charges them for breaking it.",
              zh: "把客套当承诺，再拿这个质问对方。",
            },
          },
        ],
      },
      {
        line: { zh: "最近真是忙疯了，这周都在赶项目。", en: "I've been swamped — projects all week." },
        options: [
          {
            zh: "那你忙完记得找我。",
            en: "Then remember to find me when you're done.",
            score: 3,
            note: {
              en: "Leaves the whole thing with them. Polite, and usually means it never happens.",
              zh: "把整件事都放在对方那边。客气，但通常就没有下文了。",
            },
          },
          {
            zh: "理解，我下周三之后都有空，你想吃哪家？",
            en: "Fair enough — I'm free after next Wednesday. Which place do you want?",
            score: 5,
            note: {
              en: "Offers a real window and asks them to pick. Easy to say yes to, easy to defer.",
              zh: "给出真实的时间窗，请对方选店。答应起来轻松，推迟也不失礼。",
            },
          },
          {
            zh: "忙什么呀，我帮你？",
            en: "Busy with what? Want help?",
            score: 2,
            note: {
              en: "Helpful, but it reopens a topic they were using to close the conversation.",
              zh: "是好意，但把对方用来收场的话题又打开了。",
            },
          },
        ],
      },
      {
        line: { zh: "行行行，那到时候说！", en: "Yeah yeah — we'll sort it out then!" },
        options: [
          {
            zh: "好，那就下周三，我订位子。",
            en: "Okay — next Wednesday then. I'll book.",
            score: 4,
            note: {
              en: "Turns a soft close into a commitment. Fine with a close friend, heavy with a classmate.",
              zh: "把软收场变成承诺。熟人之间没问题，普通同学会有点重。",
            },
          },
          {
            zh: "嗯，你先走，路上小心。",
            en: "Go on then — get home safe.",
            score: 3,
            note: {
              en: "Kind and completely closes it. Nothing is left to pick up later.",
              zh: "温和，也彻底收场了。之后没有可以接的话头。",
            },
          },
          {
            zh: "你说的啊，我可记住了。",
            en: "You said it — I'm holding you to that.",
            score: 5,
            note: {
              en: "Playful pressure instead of a demand. It keeps the thread alive without costing either side anything.",
              zh: "用玩笑施压，不算要求。话头留着，双方都不必付代价。",
            },
          },
        ],
      },
    ],
  },

  {
    id: "praise",
    diff: 1,
    icon: "star",
    label: { en: "A compliment", zh: "夸你中文好", ja: "褒められる" },
    brief: {
      en: {
        you: "The only foreign student in the class.",
        them: "A classmate you have spoken to twice.",
        now: "They compliment your Chinese in front of others.",
        goal: "Take it without ranking yourself against anyone.",
      },
      zh: {
        you: "班上唯一的留学生。",
        them: "只说过两次话的同学。",
        now: "对方当着别人的面夸你中文好。",
        goal: "收下这句夸，又不把自己排到谁前面。",
      },
    },
    rounds: [
      {
        line: { zh: "你中文说得真好啊！", en: "Your Chinese is really good!" },
        options: [
          {
            zh: "哪里哪里，还差得远呢。",
            en: "Not at all — still a long way to go.",
            score: 5,
            note: {
              en: "The expected modest deflection. Safe, though it can sound like a script.",
              zh: "最标准的谦虚接法。安全，但容易听着像套话。",
            },
          },
          {
            zh: "是吗？我也觉得。",
            en: "Really? I think so too.",
            score: 1,
            note: {
              en: "Agreeing with the compliment. In Chinese this reads as boasting and stops the exchange.",
              zh: "顺着夸赞承认，在中文里会被听成自夸，话也就断了。",
            },
          },
          {
            zh: "那你学学看，很难的。",
            en: "You should try learning one — it's hard.",
            score: 1,
            note: {
              en: "Turns a compliment into a contest, and implies they could not do it.",
              zh: "把夸赞变成比赛，还暗含对方做不到。",
            },
          },
        ],
      },
      {
        line: {
          zh: "真的，比我们班那个留学生说得好多了。",
          en: "Really — way better than the other exchange student in our class.",
        },
        options: [
          {
            zh: "他也很努力，我是时间多一点。",
            en: "He works hard too — I just had more time.",
            score: 5,
            note: {
              en: "Declines the ranking without contradicting them. This is the move that keeps both people intact.",
              zh: "不接这个排名，也不驳对方。这一步保住两个人。",
            },
          },
          {
            zh: "可能我天赋好。",
            en: "Maybe I'm just naturally good at it.",
            score: 1,
            note: {
              en: "Boasts and puts a classmate down in one sentence.",
              zh: "一句话既自夸又踩了同学。",
            },
          },
          {
            zh: "啊，他人怎么样？",
            en: "Oh — what's he like?",
            score: 2,
            note: {
              en: "Changes the subject. The compliment lands in the air and they may read it as refusal.",
              zh: "直接换话题，夸赞落空，对方可能理解成你不领情。",
            },
          },
        ],
      },
      {
        line: { zh: "下次班级活动你来做个分享呗？", en: "Want to do a short talk at the next class event?" },
        options: [
          {
            zh: "我水平不够，别了吧。",
            en: "I'm not good enough — maybe not.",
            score: 2,
            note: {
              en: "Refuses and puts yourself down. The invitation dies and they may not offer again.",
              zh: "又拒绝又贬低自己，邀请就断了，下次对方未必再问。",
            },
          },
          {
            zh: "行啊，我讲点我踩过的坑，大家肯定爱听。",
            en: "Sure — I'll talk about the mistakes I made. People like those.",
            score: 5,
            note: {
              en: "Accepts in a frame where you are not the expert. Modest and usable.",
              zh: "接了邀请，但把自己放在不是专家的位置。谦虚又可用。",
            },
          },
          {
            zh: "你怎么不找那个留学生？",
            en: "Why not ask the other exchange student?",
            score: 1,
            note: {
              en: "Deflects with someone else's name. Reads as sulking over the earlier comparison.",
              zh: "把别人的名字推出来，听着像还在计较刚才那句比较。",
            },
          },
        ],
      },
    ],
  },

  {
    id: "overtime",
    diff: 3,
    icon: "case",
    label: { en: "Your part-time boss", zh: "兼职老板", ja: "バイト先の店長" },
    brief: {
      en: {
        you: "Part-time at a small company, three shifts a week.",
        them: "A boss who asks on Friday night.",
        now: "They want you in over the weekend.",
        goal: "Give something without giving everything.",
      },
      zh: {
        you: "在小公司兼职，一周三个班。",
        them: "周五晚上才开口的老板。",
        now: "对方想让你周末来上班。",
        goal: "让一点，但别全让。",
      },
    },
    rounds: [
      {
        line: { zh: "这周末能不能来加个班？", en: "Can you come in this weekend?" },
        options: [
          {
            zh: "行，不过周六我只有半天，可以吗？",
            en: "Sure — but Saturday I've only got half a day. Okay?",
            score: 5,
            note: {
              en: "Says yes and sets the size of the yes in the same breath.",
              zh: "答应了，同时把这个「行」的边界说清楚。",
            },
          },
          {
            zh: "看情况吧。",
            en: "Depends how it goes.",
            score: 2,
            note: {
              en: "Leaves them unable to plan. A boss hears this as “probably not”, and remembers it.",
              zh: "对方没法安排。老板会理解成「大概不来」，并且记住。",
            },
          },
          {
            zh: "我周末很忙的，你找别人吧。",
            en: "I'm busy this weekend — ask someone else.",
            score: 1,
            note: {
              en: "A flat refusal with no reason and no alternative. Correct, and expensive.",
              zh: "直接拒绝，没理由也没替代方案。没错，但代价不小。",
            },
          },
        ],
      },
      {
        line: { zh: "半天也行。那周日的盘点你也能来吧？", en: "Half a day works. You can do the Sunday stocktake too, right?" },
        options: [
          {
            zh: "可以，那两天我都来。",
            en: "Sure, I'll come both days.",
            score: 2,
            note: {
              en: "Two yeses, and the second one cancels the limit you just set.",
              zh: "连说两个「行」，第二个把刚立的界限抵消了。",
            },
          },
          {
            zh: "周日我已经答应了家里的事，周一早我提前一小时来补。",
            en: "Sunday I promised my family something. I'll come in an hour early on Monday instead.",
            score: 5,
            note: {
              en: "A refusal with a reason and a substitute. This is how the limit survives.",
              zh: "拒绝带理由，还给替代方案。界限就是这么保住的。",
            },
          },
          {
            zh: "不是说好半天吗？",
            en: "We said half a day, didn't we?",
            score: 3,
            note: {
              en: "Fair, and it opens a fight over the deal instead of just restating it.",
              zh: "占理，但把「说好的」摆出来较真，容易变成争这笔账。",
            },
          },
        ],
      },
      {
        line: { zh: "那周一早你八点到，我把钥匙给你。", en: "Monday eight, then. I'll leave you the keys." },
        options: [
          {
            zh: "好，八点。",
            en: "Okay — eight.",
            score: 5,
            note: {
              en: "Clean close. You traded the hour, so take it without grumbling.",
              zh: "干脆收尾。这一小时是换来的，别再嘟囔。",
            },
          },
          {
            zh: "八点太早了，九点行不行？",
            en: "Eight's early — nine instead?",
            score: 3,
            note: {
              en: "Fine to negotiate, but you already offered the hour. Re-opening it costs goodwill.",
              zh: "可以谈，但你刚主动给了这一小时，再讨价会消耗人情。",
            },
          },
          {
            zh: "行，反正我也没别的事。",
            en: "Fine, I've got nothing else on anyway.",
            score: 1,
            note: {
              en: "Undercuts the boundary you just set. Next weekend the ask comes bigger.",
              zh: "把刚划的界限自己拆了。下个周末对方会要得更多。",
            },
          },
        ],
      },
    ],
  },

  {
    id: "interview",
    diff: 3,
    icon: "doc",
    label: { en: "An internship interview", zh: "面试", ja: "インターン面接" },
    brief: {
      en: {
        you: "Second-year student, first real interview.",
        them: "An HR manager with a stack of resumes.",
        now: "They ask why this company, then start digging.",
        goal: "Sound specific, not eager.",
      },
      zh: {
        you: "大二，第一次正式面试。",
        them: "面前一摞简历的 HR。",
        now: "对方问为什么选这家公司，然后开始追问细节。",
        goal: "说得具体，别显得急。",
      },
    },
    rounds: [
      {
        line: { zh: "你为什么想来我们公司？", en: "Why do you want to join us?" },
        options: [
          {
            zh: "因为你们公司很有名。",
            en: "Because your company is well known.",
            score: 1,
            note: {
              en: "Says nothing about you. Every candidate says it, and interviewers stop listening here.",
              zh: "没有一个字关于你。每个候选人都这么说，面试官通常听到这句就走神。",
            },
          },
          {
            zh: "我做过一个和你们业务很像的课程项目，想接着做下去。",
            en: "I built a course project close to your business, and I want to keep going with it.",
            score: 5,
            note: {
              en: "Connects your work to theirs. It is also the only version they can ask a follow-up about.",
              zh: "把自己的事和对方的事接上，也是唯一能被追问下去的版本。",
            },
          },
          {
            zh: "我投了很多家，你们先回我。",
            en: "I applied to a lot of places — you replied first.",
            score: 1,
            note: {
              en: "Honest, and fatal. It tells them they were not chosen.",
              zh: "诚实，也致命。等于告诉对方自己不是被选中的那家。",
            },
          },
        ],
      },
      {
        line: { zh: "那个项目，你具体做了什么？", en: "That project — what exactly did you do?" },
        options: [
          {
            zh: "主要是团队一起做的，我也参与了不少。",
            en: "It was mostly a team thing — I was involved quite a bit.",
            score: 2,
            note: {
              en: "The answer everyone gives when there is nothing to point at.",
              zh: "没有具体东西可指的时候，人人都会这么说。",
            },
          },
          {
            zh: "我负责数据那部分，清洗规则是我定的，代码在 GitHub 上。",
            en: "I did the data side. I wrote the cleaning rules, and the code is on GitHub.",
            score: 5,
            note: {
              en: "A part, a decision, and a place to check it. Specific beats senior-sounding.",
              zh: "一块活、一个决定、一个可查的地址。具体比听起来资深更有用。",
            },
          },
          {
            zh: "都做了一点，什么都能上手。",
            en: "A bit of everything — I can pick up anything.",
            score: 3,
            note: {
              en: "Broad but unproven. Fine as a second sentence, weak as the whole answer.",
              zh: "面宽但没证据。作为第二句可以，作为全部回答偏空。",
            },
          },
        ],
      },
      {
        line: { zh: "你还有什么想问我们的吗？", en: "Anything you want to ask us?" },
        options: [
          {
            zh: "没有了，谢谢。",
            en: "No, thank you.",
            score: 1,
            note: {
              en: "Reads as no interest. This is the cheapest question in the interview and most people waste it.",
              zh: "听着像没兴趣。这是面试里最便宜的一问，多数人浪费掉了。",
            },
          },
          {
            zh: "这个岗位前半年最重要的一件事是什么？",
            en: "What's the single most important thing for this role in the first six months?",
            score: 5,
            note: {
              en: "Shows you think in priorities, and hands them a question they enjoy answering.",
              zh: "显示你按优先级想事，也给了对方一个愿意答的问题。",
            },
          },
          {
            zh: "加班多吗？",
            en: "Is there a lot of overtime?",
            score: 2,
            note: {
              en: "A fair question, badly placed. As the first thing you ask, it sets the whole tone.",
              zh: "问题本身合理，位置不对。作为第一个问题，它定了整场的调子。",
            },
          },
        ],
      },
    ],
  },

  {
    id: "market",
    diff: 1,
    icon: "shop",
    label: { en: "Haggling at the market", zh: "菜市场砍价", ja: "市場で値切る" },
    brief: {
      en: {
        you: "First time shopping without a Chinese friend.",
        them: "A stall owner who has done this ten thousand times.",
        now: "You think the price is high. They think you are a tourist.",
        goal: "Get a small discount without becoming a joke.",
      },
      zh: {
        you: "第一次没带中国朋友去菜市场。",
        them: "卖了上万次菜的摊主。",
        now: "你觉得价高了，对方觉得你是游客。",
        goal: "便宜一点，又别把自己砍成笑话。",
      },
    },
    rounds: [
      {
        line: { zh: "这个价我卖不了，我这都是今早刚到的。", en: "I can't do that price — this all came in this morning." },
        options: [
          {
            zh: "那算了，我去别家看看。",
            en: "Never mind, I'll look elsewhere.",
            score: 3,
            note: {
              en: "A real move, and sometimes the right one. But walking away from the good stall costs you the good stall.",
              zh: "是张真牌，有时也确实管用。但走掉的往往是最好的那家。",
            },
          },
          {
            zh: "老板，我要两斤，能不能抹个零？",
            en: "I'll take two jin — can you round it down?",
            score: 5,
            note: {
              en: "Gives volume, asks for a small concession. The classic opening, and it lets them say yes cheaply.",
              zh: "先给量，再要个小让步。最标准的开场，对方答应起来不心疼。",
            },
          },
          {
            zh: "你这价太黑了吧。",
            en: "That price is a rip-off.",
            score: 1,
            note: {
              en: "Insults the person you are buying from. Even if you win, the next visit starts cold.",
              zh: "骂的是卖你东西的人。就算赢了，下次来也是冷脸。",
            },
          },
        ],
      },
      {
        line: { zh: "两斤啊……行，给你抹两块。", en: "Two jin… fine, I'll take two yuan off." },
        options: [
          {
            zh: "谢谢老板，以后我都在你这儿买。",
            en: "Thanks — I'll buy from you from now on.",
            score: 5,
            note: {
              en: "Closes with a relationship instead of a discount. This is what the stall owner actually wants.",
              zh: "收在一段关系上，不是收在两块钱上。摊主要的就是这个。",
            },
          },
          {
            zh: "才两块啊？",
            en: "Only two yuan?",
            score: 2,
            note: {
              en: "Pushing right after they conceded. The next concession costs more than it is worth.",
              zh: "对方刚让步就再顶一句，下一次让步要付的人情比钱贵。",
            },
          },
          {
            zh: "那再送我两根葱吧。",
            en: "Throw in a couple of spring onions then.",
            score: 3,
            note: {
              en: "Common and usually fine — but immediately after a discount it reads as greedy.",
              zh: "很常见，一般也行。只是刚让完价就再要，容易显得贪。",
            },
          },
        ],
      },
      {
        line: {
          zh: "小伙子会讲话。下次来提前跟我说，我给你留好的。",
          en: "You talk well. Tell me before you come next time and I'll set aside the good ones.",
        },
        options: [
          {
            zh: "好嘞，那我加您微信？",
            en: "Great — can I add you on WeChat?",
            score: 5,
            note: {
              en: "Moves the relationship somewhere it can actually continue. Slightly forward, and usually welcome.",
              zh: "把关系挪到能继续的地方。略主动，一般对方乐意。",
            },
          },
          {
            zh: "不用不用，我随便买买。",
            en: "No need — I just buy casually.",
            score: 2,
            note: {
              en: "Declines the relationship they just offered. Polite words, cold effect.",
              zh: "把对方刚递过来的关系推掉了。话很客气，效果很冷。",
            },
          },
          {
            zh: "那您给我便宜点就行。",
            en: "Just give me a better price, that's all.",
            score: 1,
            note: {
              en: "Reduces an offered relationship to a discount.",
              zh: "把对方递的关系直接折算成折扣。",
            },
          },
        ],
      },
    ],
  },

  {
    id: "classgroup",
    diff: 1,
    icon: "people",
    label: { en: "The class group chat", zh: "班级群", ja: "クラスグループ" },
    brief: {
      en: {
        you: "One of forty in a WeChat class group.",
        them: "The class monitor, tagging you in public.",
        now: "They need you at tomorrow's meeting.",
        goal: "Say no, or say yes, without leaving a bad impression in writing.",
      },
      zh: {
        you: "四十人的班级群里的一员。",
        them: "当众 @ 你的班长。",
        now: "对方要你明天到会。",
        goal: "拒或应都行，别在字面上留下坏印象。",
      },
    },
    rounds: [
      {
        line: { zh: "@你 明天下午的班会你能来吗？", en: "@you — can you make tomorrow afternoon's class meeting?" },
        options: [
          {
            zh: "不能，我有事。",
            en: "No, I'm busy.",
            score: 1,
            note: {
              en: "A flat no in a group chat. Everyone reads it, and it reads as attitude.",
              zh: "群里一句硬拒，所有人都看得见，读出来就是态度问题。",
            },
          },
          {
            zh: "明天下午我有课，会后我看记录补上，需要我做的部分今晚先发群里。",
            en: "I have class tomorrow afternoon. I'll catch up from the notes, and I'll post my part tonight.",
            score: 5,
            note: {
              en: "Declines and replaces yourself in the same message. Written in public, that is what saves face.",
              zh: "拒绝的同时把自己那份补上。写在群里，这一句才是保面子的东西。",
            },
          },
          {
            zh: "看情况吧。",
            en: "Depends.",
            score: 2,
            note: {
              en: "Leaves forty people waiting. In a group this is read as dodging.",
              zh: "让四十个人等着。在群里，这被当成躲。",
            },
          },
        ],
      },
      {
        line: { zh: "这次要选班服，最好本人到场。", en: "We're picking class shirts — better if you're there in person." },
        options: [
          {
            zh: "那我调一下课，尽量到。",
            en: "I'll move my class and try to be there.",
            score: 5,
            note: {
              en: "Moves toward them without over-promising. 「尽量」 here reads as effort, not as an exit.",
              zh: "朝对方走一步，但没把话说死。这里的「尽量」是努力的意思，不是退路。",
            },
          },
          {
            zh: "线上投个票不行吗？",
            en: "Can't we just vote online?",
            score: 3,
            note: {
              en: "Reasonable, and it sounds like resisting the group's arrangement.",
              zh: "合理，但听着像不服安排。",
            },
          },
          {
            zh: "班服而已，你们定就行。",
            en: "It's just shirts — you all decide.",
            score: 1,
            note: {
              en: "Dismisses work other people are doing. 「而已」 is the word that does the damage.",
              zh: "把别人正在做的事说轻了。坏就坏在「而已」这两个字。",
            },
          },
        ],
      },
      {
        line: { zh: "行，那你先看看这几个款式，群里说下意见。", en: "Okay — look at these designs and say what you think in the group." },
        options: [
          {
            zh: "都行，你们选。",
            en: "Any of them's fine — you pick.",
            score: 1,
            note: {
              en: "Opting out of a decision you were invited into. It reads as not caring about the class.",
              zh: "被拉进决策却退出去，读出来是对班级不上心。",
            },
          },
          {
            zh: "第二款吧，颜色耐脏。尺码我报 M。",
            en: "The second one — the colour hides dirt. My size is M.",
            score: 5,
            note: {
              en: "A choice with a reason, plus the information they would have had to ask for.",
              zh: "给了选择还带理由，顺手把对方本来要追问的信息一起给了。",
            },
          },
          {
            zh: "我先不说话，免得带节奏。",
            en: "I'll stay quiet so I don't sway people.",
            score: 2,
            note: {
              en: "Over-cautious in a forty-person group. It reads as distance, not modesty.",
              zh: "四十人的群里这么谨慎，读出来是疏远，不是谦虚。",
            },
          },
        ],
      },
    ],
  },
];
