/* =========================================================
   Echo · 语料库（自动生成，请勿手改）
   ---------------------------------------------------------
   来源：corpus/corpus_v3.json（+ translations.json 的英日讲解）
   重建：python corpus/sync_corpus.py

   字段说明：
     scene / relation / speaker   三语标签
     context                     目标句之前那一轮，作为解码的上文
     zh                          目标短语所在的那句原话
     target / core               原话片段 / 提炼后的核心词
     targetSpeaker               self=我说的, other=对方说的
     content[lang]               讲解（英文目前只有 v2 的 20 条）
   ========================================================= */

const CORPUS = [
{"id":"c001","sourceId":1,"origin":"v2#1","scene":{"zh":"宿舍","en":"Dorm","ja":"寮"},"relation":{"zh":"同宿舍室友","en":"Roommates","ja":"ルームメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"你下楼买饭吗？顺便帮我带一份呗，我打游戏走不开。","en":"你下楼买饭吗？顺便帮我带一份呗，我打游戏走不开。","ja":"你下楼买饭吗？顺便帮我带一份呗，我打游戏走不开。"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"行吧。","target":"行吧","core":"行吧","targetSpeaker":"self","pinyin":"xíng ba","surface":"我同意了","content":{"en":{"literal":"Alright then.","intent":"I don't want to go, but I'm not going to fall out with my roommate over something this small. I say yes now and quietly keep score.","relation":"A favour accepted with a tally already running. Two more of these and the next 「行吧」 will be a lot shorter.","emotion":"Reluctant compliance","confidence":0.9,"replies":[{"zh":"行，不过下次换你带了。我这周作业堆得有点多。","en":"Fine — but you're getting it next time. I'm buried in coursework this week."},{"zh":"我今天真有点累，你自己点个外卖吧。","en":"I'm genuinely wiped today — just order delivery for yourself."}]},"ja":{"literal":"はい、わかった。","intent":"行きたくない。でも、こんなことでルームメイトと気まずくなるのは損。とりあえず引き受けて、心の中ではちゃんと数えておく。","relation":"しぶしぶ引き受けた、という記録がもう動き始めている。これが二度三度続けば、次の「行吧」はずっと短くなる。","emotion":"しぶしぶの承諾","confidence":0.9,"replies":[{"zh":"行，不过下次换你带了。我这周作业堆得有点多。","ja":"いいよ。でも次はそっちの番ね。今週は課題が溜まってる。"},{"zh":"我今天真有点累，你自己点个外卖吧。","ja":"今日は本当に疲れてるから、デリバリー頼んで。"}]},"zh":{"literal":"我同意了","intent":"不想去，但不想为这点小事跟室友闹不愉快，先答应下来，心里已经记了一笔。","relation":"勉强的应承，心里已经在记账。再来两次，下一个「行吧」会短得多。","emotion":"无奈、敷衍、轻微不情愿","confidence":0.9,"replies":[{"zh":"行，不过下次换你带了。我这周作业堆得有点多。"},{"zh":"我今天真有点累，你自己点个外卖吧。"}]}}},
{"id":"c002","sourceId":2,"origin":"v2#2","scene":{"zh":"职场","en":"Workplace","ja":"職場"},"relation":{"zh":"同组同事","en":"Colleagues","ja":"同僚"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"这个需求明天上线前改一下，就调个颜色、加个字段，很快的。","en":"这个需求明天上线前改一下，就调个颜色、加个字段，很快的。","ja":"这个需求明天上线前改一下，就调个颜色、加个字段，很快的。"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"行吧。","target":"行吧","core":"行吧","targetSpeaker":"self","pinyin":"xíng ba","surface":"我接受了","content":{"en":{"literal":"Alright.","intent":"Outwardly accepted. What is actually being said is: here is another last-minute addition. The yes also moves responsibility for the schedule onto whoever asked.","relation":"Compliance with the blame already assigned. If the release slips, this 「行吧」 is the receipt.","emotion":"Suppressed irritation","confidence":0.88,"replies":[{"zh":"可以改。不过加字段会动到接口，明天上线有风险，我们把优先级排一下？","en":"I can change it. But a new field touches the API, so tomorrow's release is at risk. Shall we re-order the priorities?"},{"zh":"今天改不完，最早明天下午给你。","en":"I can't finish it today — tomorrow afternoon at the earliest."}]},"ja":{"literal":"はい。","intent":"表面上は受け入れた。でも実質は「また急な追加か」という不満。同時に、スケジュールの責任を依頼した側に押し返している。","relation":"引き受けたふりをして、責任の所在はもう相手に移してある。リリースが遅れたら、この「行吧」がその証拠になる。","emotion":"抑えた不満","confidence":0.88,"replies":[{"zh":"可以改。不过加字段会动到接口，明天上线有风险，我们把优先级排一下？","ja":"直せます。ただ、項目を足すとAPIに触るので明日のリリースは危険です。優先順位を付け直しませんか。"},{"zh":"今天改不完，最早明天下午给你。","ja":"今日中には終わりません。早くて明日の午後です。"}]},"zh":{"literal":"我接受了","intent":"表面接受，实际在表达「这又是一次临时加戏」的不满，并把责任边界推给对方的排期决定。","relation":"应承的同时，责任已经推回给提需求的人。上线真出问题，这句「行吧」就是凭证。","emotion":"压抑的不满、疲惫","confidence":0.88,"replies":[{"zh":"可以改。不过加字段会动到接口，明天上线有风险，我们把优先级排一下？"},{"zh":"今天改不完，最早明天下午给你。"}]}}},
{"id":"c003","sourceId":3,"origin":"v2#3","scene":{"zh":"恋爱","en":"Romance","ja":"恋愛"},"relation":{"zh":"情侣","en":"Couple","ja":"恋人同士"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"今天几号来着？……哦，好像是我们在一起的日子吧。","en":"今天几号来着？……哦，好像是我们在一起的日子吧。","ja":"今天几号来着？……哦，好像是我们在一起的日子吧。"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"算了。","target":"算了","core":"算了","targetSpeaker":"self","pinyin":"suàn le","surface":"不说了，算了","content":{"en":{"literal":"Forget it.","intent":"It isn't really “forget it”. It's disappointment that has piled up past the point of reminding, plus a wait to see whether the other person asks — and makes it up.","relation":"A test, not a dismissal. The right move is to stop and ask; letting it slide reads as one more confirmation.","emotion":"Hurt, testing you","confidence":0.92,"replies":[{"zh":"其实我挺在意的。你要是不记得，我会有点难过。","en":"It actually matters to me. If you don't remember, it stings a little."},{"zh":"我在意，但我也不想每次都当提醒你的那个人。","en":"I care — I just don't want to be the one who reminds you every time."}]},"ja":{"literal":"もういい。","intent":"本当に「もういい」わけではない。失望が溜まって、自分からはもう言いたくないだけ。相手が気づいて聞いてくるのを待っている。","relation":"試している。ここで流すと「やっぱり分かってくれない」という確認になってしまう。一度立ち止まって聞くのが正解。","emotion":"傷つき、試している","confidence":0.92,"replies":[{"zh":"其实我挺在意的。你要是不记得，我会有点难过。","ja":"実は気にしてる。覚えていてくれないと、ちょっと悲しい。"},{"zh":"我在意，但我也不想每次都当提醒你的那个人。","ja":"気にしてるけど、毎回わたしが言う役は嫌なの。"}]},"zh":{"literal":"不说了，算了","intent":"不是真的算了，是失望累积到不想再提醒，等对方主动追问和补救。","relation":"这是一次试探，不是结束。正确做法是停下来问一句；轻轻放过，会被当成又一次“果然不记得”。","emotion":"委屈、失望、赌气","confidence":0.92,"replies":[{"zh":"其实我挺在意的。你要是不记得，我会有点难过。"},{"zh":"我在意，但我也不想每次都当提醒你的那个人。"}]}}},
{"id":"c004","sourceId":4,"origin":"v2#4","scene":{"zh":"职场","en":"Workplace","ja":"職場"},"relation":{"zh":"同组同事","en":"Colleagues","ja":"同僚"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"这次汇报我来讲吧，数据这块我熟。","en":"这次汇报我来讲吧，数据这块我熟。","ja":"这次汇报我来讲吧，数据这块我熟。"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"算了。","target":"算了","core":"算了","targetSpeaker":"self","pinyin":"suàn le","surface":"不争了","content":{"en":{"literal":"Never mind.","intent":"No argument now — but the credit being taken is noted. Next time the boundary gets drawn some other way.","relation":"A fight postponed, not cancelled. Silence here usually comes back later as a refusal to help.","emotion":"Bottled up, cold","confidence":0.85,"replies":[{"zh":"数据是我整理的，我想自己讲这部分。要不我们分工，你讲结论我讲数据？","en":"I compiled the data, so I'd like to present that part. Let's split it — you take the conclusions, I take the numbers."},{"zh":"那我把整理好的数据发你，讲的时候提一下来源。","en":"Then I'll send you the cleaned dataset — just mention where it came from when you present."}]},"ja":{"literal":"もういい。","intent":"その場では争わない。でも「手柄を取られた」ことはちゃんと覚えていて、次は別のやり方で線を引く。","relation":"喧嘩を中止しただけで、取り消したわけではない。ここの沈黙は、たいてい後で「協力しない」という形で返ってくる。","emotion":"飲み込んだ、冷めた怒り","confidence":0.85,"replies":[{"zh":"数据是我整理的，我想自己讲这部分。要不我们分工，你讲结论我讲数据？","ja":"データはわたしがまとめました。この部分は自分で説明したいです。結論はそちら、データはわたし、で分担しませんか。"},{"zh":"那我把整理好的数据发你，讲的时候提一下来源。","ja":"では整理したデータを送ります。発表のときに出典だけ触れてください。"}]},"zh":{"literal":"不争了","intent":"当场不争，但把「功劳被拿走」这件事记下来，下一次会用别的方式划清界限。","relation":"争执被推迟，而不是取消。这里的沉默，之后多半会以“不配合”的形式出现。","emotion":"憋屈、克制的冷静","confidence":0.85,"replies":[{"zh":"数据是我整理的，我想自己讲这部分。要不我们分工，你讲结论我讲数据？"},{"zh":"那我把整理好的数据发你，讲的时候提一下来源。"}]}}},
{"id":"c005","sourceId":5,"origin":"v2#5","scene":{"zh":"恋爱","en":"Romance","ja":"恋愛"},"relation":{"zh":"情侣","en":"Couple","ja":"恋人同士"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"晚上想吃什么？你定。","en":"晚上想吃什么？你定。","ja":"晚上想吃什么？你定。"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"随便。","target":"随便","core":"随便","targetSpeaker":"self","pinyin":"suí biàn","surface":"你决定，我都行","content":{"en":{"literal":"Whatever.","intent":"There is a clear preference — it just won't be said first. The hope is that the other person remembers and guesses right. A wrong guess counts as not caring enough.","relation":"A question, not an answer. Two concrete options beat one open “what do you want”.","emotion":"Sulky, testing you","confidence":0.9,"replies":[{"zh":"我想吃上次那家火锅。你要是不想吃，我们换一个也行。","en":"I want that hotpot place we went to. If you don't, we can switch."},{"zh":"我有点想吃辣的，你定个地方？","en":"I'm in the mood for something spicy — pick a place?"}]},"ja":{"literal":"なんでもいい。","intent":"食べたいものは決まっている。でも先には言わない。覚えていて、当ててくれることを期待している。外したら「気持ちが足りない」という判定になる。","relation":"答えではなく、問いかけ。オープンな質問より、具体的な二択を出すほうが当たる。","emotion":"すねて、試している","confidence":0.9,"replies":[{"zh":"我想吃上次那家火锅。你要是不想吃，我们换一个也行。","ja":"この前の火鍋の店がいい。嫌なら別のでもいいよ。"},{"zh":"我有点想吃辣的，你定个地方？","ja":"辛いものが食べたい気分。店は決めてくれる？"}]},"zh":{"literal":"你决定，我都行","intent":"心里有明确偏好，但不肯先说，希望对方记得并主动猜中；猜不中就说明不够在意。","relation":"这不是答案，是提问。给两个具体选项比开放式的“你想吃什么”有效得多。","emotion":"别扭、隐性不满、试探","confidence":0.9,"replies":[{"zh":"我想吃上次那家火锅。你要是不想吃，我们换一个也行。"},{"zh":"我有点想吃辣的，你定个地方？"}]}}},
{"id":"c006","sourceId":6,"origin":"v2#6","scene":{"zh":"朋友","en":"Friends","ja":"友人"},"relation":{"zh":"朋友","en":"Friends","ja":"友人"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"周末去哪玩？你提一个，别又是我定。","en":"周末去哪玩？你提一个，别又是我定。","ja":"周末去哪玩？你提一个，别又是我定。"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"随便。","target":"随便","core":"随便","targetSpeaker":"self","pinyin":"suí biàn","surface":"我无所谓","content":{"en":{"literal":"Anything works.","intent":"Tired of being the one who decides and then gets blamed. 「随便」 hands the choice and the responsibility back in one word.","relation":"A refusal to lead. Ask again and you'll get the same word — offer a concrete plan instead.","emotion":"Worn out, faintly defiant","confidence":0.87,"replies":[{"zh":"我这周有点累，不想跑远。要不就在家看片，你们定片子。","en":"I'm tired this week and don't want to travel far. How about a film at home — you all pick."},{"zh":"我来定也行，但定了就别挑。","en":"I'll decide if you want, but no complaints once I do."}]},"ja":{"literal":"どこでもいいよ。","intent":"決める側になって、あとで文句を言われる役はもう嫌。『随便』の一言で、選択権と責任をまとめて返している。","relation":"リードを拒否している。もう一度聞いても同じ言葉が返るだけ。具体的な案を出すほうが早い。","emotion":"疲れ、かすかな反抗","confidence":0.87,"replies":[{"zh":"我这周有点累，不想跑远。要不就在家看片，你们定片子。","ja":"今週は疲れてて遠出はしたくない。家で映画でもどう？作品はそっちで決めて。"},{"zh":"我来定也行，但定了就别挑。","ja":"俺が決めてもいいけど、決めたら文句なしで。"}]},"zh":{"literal":"我无所谓","intent":"不想再当那个做决定又背锅的人，用「随便」把选择权和责任一起推回去。","relation":"拒绝带头。再问一次只会得到同一个词——不如直接给一个具体方案。","emotion":"疲惫、敷衍、隐隐的对抗","confidence":0.87,"replies":[{"zh":"我这周有点累，不想跑远。要不就在家看片，你们定片子。"},{"zh":"我来定也行，但定了就别挑。"}]}}},
{"id":"c007","sourceId":7,"origin":"v2#7","scene":{"zh":"线上","en":"Online chat","ja":"オンライン"},"relation":{"zh":"朋友","en":"Friends","ja":"友人"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"好久没见了，这周出来聚聚？我请你吃饭。","en":"好久没见了，这周出来聚聚？我请你吃饭。","ja":"好久没见了，这周出来聚聚？我请你吃饭。"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"这周有点忙，改天吧。","target":"改天","core":"改天","targetSpeaker":"self","pinyin":"gǎi tiān","surface":"换个时间再约","content":{"en":{"literal":"I'm a bit busy this week — some other day.","intent":"A polite no, with no real plan to reschedule. 「改天」 is the social cushion that never names a date.","relation":"The door looks open but isn't. If they meant it, a day would already be on the table.","emotion":"Polite, distant","confidence":0.9,"replies":[{"zh":"谢谢你还想着我。最近确实排不开，等我这边松一点我主动约你。","en":"Thanks for thinking of me. I really can't fit it in right now — I'll reach out myself when things ease up."},{"zh":"这周末不行，下周三晚上可以吗？","en":"This weekend doesn't work — how about next Wednesday evening?"}]},"ja":{"literal":"今週はちょっと忙しいから、また今度ね。","intent":"丁寧な断りで、実際にまた誘う予定はない。『改天』は日付を決めないためのクッション。","relation":"ドアは開いているように見えて、開いていない。本気なら日付が先に出る。","emotion":"礼儀正しく、距離がある","confidence":0.9,"replies":[{"zh":"谢谢你还想着我。最近确实排不开，等我这边松一点我主动约你。","ja":"覚えていてくれてありがとう。今は本当に予定が詰まってる。落ち着いたらこちらから連絡するね。"},{"zh":"这周末不行，下周三晚上可以吗？","ja":"今週末は無理。来週の水曜の夜なら大丈夫？"}]},"zh":{"literal":"换个时间再约","intent":"礼貌拒绝，且没有真的打算再约；「改天」是不给具体时间的社交缓冲。","relation":"门看着开着，其实没开。真有意的人，会先给出一个具体日子。","emotion":"客气、疏离、不想伤面子","confidence":0.9,"replies":[{"zh":"谢谢你还想着我。最近确实排不开，等我这边松一点我主动约你。"},{"zh":"这周末不行，下周三晚上可以吗？"}]}}},
{"id":"c008","sourceId":8,"origin":"v2#8","scene":{"zh":"职场","en":"Workplace","ja":"職場"},"relation":{"zh":"同组同事","en":"Colleagues","ja":"同僚"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"能不能先借我两万？下个月发工资就还你。","en":"能不能先借我两万？下个月发工资就还你。","ja":"能不能先借我两万？下个月发工资就还你。"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"这个……改天再说吧。","target":"改天","core":"改天","targetSpeaker":"self","pinyin":"gǎi tiān","surface":"以后再说这事","content":{"en":{"literal":"This… let's talk about it another day.","intent":"A refusal to lend, softened so the relationship survives the moment. The delay parks the topic; nothing will come of it.","relation":"A no wrapped in a postponement. If it comes up again, they already know the answer.","emotion":"Awkward, guarded","confidence":0.88,"replies":[{"zh":"这个数我确实拿不出来。你要不问问公司能不能预支，或者我帮你看看别的办法？","en":"I genuinely can't put that together. Could you ask about an advance, or shall I help you look at other options?"},{"zh":"我最近手头也紧，帮不上，抱歉。","en":"Money's tight for me too right now — sorry, I can't help."}]},"ja":{"literal":"これは……また今度にしましょう。","intent":"貸さない、という断り。でもその場で関係を壊したくないので、先延ばしにして話題を宙吊りにする。実際には続きは来ない。","relation":"先延ばしの形をした「ノー」。もう一度持ち出されたら、相手も答えは分かっている。","emotion":"気まずい、警戒","confidence":0.88,"replies":[{"zh":"这个数我确实拿不出来。你要不问问公司能不能预支，或者我帮你看看别的办法？","ja":"その額はさすがに用意できないです。前借りができるか聞いてみるか、他の手を一緒に考えましょうか。"},{"zh":"我最近手头也紧，帮不上，抱歉。","ja":"こちらも今きつくて、力になれません。ごめんなさい。"}]},"zh":{"literal":"以后再说这事","intent":"拒绝借钱，但不想当场把关系弄僵，用拖延把话题挂起，实际不会有下文。","relation":"裹着“改天”的拒绝。再提一次，对方其实已经知道答案了。","emotion":"尴尬、防备、为难","confidence":0.88,"replies":[{"zh":"这个数我确实拿不出来。你要不问问公司能不能预支，或者我帮你看看别的办法？"},{"zh":"我最近手头也紧，帮不上，抱歉。"}]}}},
{"id":"c009","sourceId":9,"origin":"v2#9","scene":{"zh":"职场","en":"Workplace","ja":"職場"},"relation":{"zh":"求职者与面试官","en":"Candidate and interviewer","ja":"応募者と面接官"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"你的经历挺匹配的，我们再综合评估一下，有结果通知你。","en":"你的经历挺匹配的，我们再综合评估一下，有结果通知你。","ja":"你的经历挺匹配的，我们再综合评估一下，有结果通知你。"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"好的，那我再看看。","target":"再看看","core":"再看看","targetSpeaker":"self","pinyin":"zài kàn kan","surface":"我会继续关注","content":{"en":{"literal":"Okay, I'll take another look then.","intent":"Heard the backup-status loud and clear, and answers in the same vague register — while signalling there are other options in play.","relation":"Mirrored ambiguity. Both sides keep face; neither is committing.","emotion":"Disappointed, keeping composure","confidence":0.82,"replies":[{"zh":"明白。方便给个大概的时间节点吗？我这边也在推进其他机会，好做个安排。","en":"Understood. Could you give a rough timeline? I'm moving on other options too, so it helps me plan."},{"zh":"好的，方便的话给个大概时间，我这边也做个准备。","en":"Sure — a rough date would help me plan on my side."}]},"ja":{"literal":"わかりました、ではまた見てみます。","intent":"自分が「次点」だと理解した上で、同じ曖昧な言い方で返している。同時に、他にも選択肢があることを匂わせる。","relation":"曖昧さの返し合い。どちらも面子を保ち、どちらも約束していない。","emotion":"落胆、体裁は保つ","confidence":0.82,"replies":[{"zh":"明白。方便给个大概的时间节点吗？我这边也在推进其他机会，好做个安排。","ja":"承知しました。目安の時期を教えていただけますか。他も進めているので、予定を組みたいです。"},{"zh":"好的，方便的话给个大概时间，我这边也做个准备。","ja":"わかりました。差し支えなければ目安だけ教えてください。こちらも準備します。"}]},"zh":{"literal":"我会继续关注","intent":"听懂了自己是备选，用同样的模糊话术回应，同时暗示自己手上还有别的机会。","relation":"双方用同一种模糊话术互留体面，谁也没承诺什么。","emotion":"失落、不甘、保持体面","confidence":0.82,"replies":[{"zh":"明白。方便给个大概的时间节点吗？我这边也在推进其他机会，好做个安排。"},{"zh":"好的，方便的话给个大概时间，我这边也做个准备。"}]}}},
{"id":"c010","sourceId":10,"origin":"v2#10","scene":{"zh":"消费","en":"Shopping","ja":"買い物"},"relation":{"zh":"顾客与服务者","en":"Customer and staff","ja":"客と店員"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"这款今天最后一天活动价，真的很划算，要不要直接给你包起来？","en":"这款今天最后一天活动价，真的很划算，要不要直接给你包起来？","ja":"这款今天最后一天活动价，真的很划算，要不要直接给你包起来？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我再看看。","target":"再看看","core":"再看看","targetSpeaker":"self","pinyin":"zài kàn kan","surface":"我还要再逛一逛","content":{"en":{"literal":"I'll look around some more.","intent":"A clear no, aimed at ending the sales pitch rather than the politeness. 「再看看」 closes the conversation without costing anyone face.","relation":"Polite termination. A good salesperson reads it as final.","emotion":"Perfunctory, mildly pressured","confidence":0.85,"replies":[{"zh":"谢谢，我今天先不买。需要的话我自己再看，你不用招呼我。","en":"Thanks, not today. I'll browse on my own — no need to look after me."},{"zh":"我先转转，有需要再叫你。","en":"I'll have a wander — I'll call you if I need anything."}]},"ja":{"literal":"もう少し見てみます。","intent":"買わない、という意思ははっきりしている。ただ、これ以上売り込まれたくないので、角を立てずに会話を終わらせている。","relation":"丁寧な終了宣言。分かっている店員なら、ここで引く。","emotion":"適当、軽い圧を感じている","confidence":0.85,"replies":[{"zh":"谢谢，我今天先不买。需要的话我自己再看，你不用招呼我。","ja":"ありがとうございます。今日は買いません。必要なら自分で見ますので、お構いなく。"},{"zh":"我先转转，有需要再叫你。","ja":"もう少し見て回ります。必要になったら声をかけます。"}]},"zh":{"literal":"我还要再逛一逛","intent":"明确不买，但不想被继续推销，用「再看看」终止对话而不撕破脸。","relation":"礼貌的终止符。懂行的店员会就此收手。","emotion":"敷衍、轻微压力、保持礼貌","confidence":0.85,"replies":[{"zh":"谢谢，我今天先不买。需要的话我自己再看，你不用招呼我。"},{"zh":"我先转转，有需要再叫你。"}]}}},
{"id":"c011","sourceId":11,"origin":"v2#11","scene":{"zh":"家庭","en":"Family","ja":"家庭"},"relation":{"zh":"父母与子女","en":"Parent and child","ja":"親子"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"你看隔壁小王，孩子都上幼儿园了。你也该考虑考虑了吧？","en":"你看隔壁小王，孩子都上幼儿园了。你也该考虑考虑了吧？","ja":"你看隔壁小王，孩子都上幼儿园了。你也该考虑考虑了吧？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"行，你开心就好。","target":"你开心就好","core":"你开心就好","targetSpeaker":"self","pinyin":"nǐ kāi xīn jiù hǎo","surface":"你高兴就行","content":{"en":{"literal":"As long as you're happy.","intent":"This isn't a blessing — it's a door closing. You agree to nothing while making sure she hears the edge: what you care about is your own peace of mind, not mine.","relation":"Compliance that ends the call and starts a silence. She won't bring it up again soon, and she'll remember the tone.","emotion":"Weary, resigned, quietly sharp","confidence":0.86,"replies":[{"zh":"妈，我知道你着急。这事我心里有数，有进展我第一个告诉你。","en":"Mum, I know you're worried. I'm on top of it — you'll be the first to hear when something changes."},{"zh":"妈，我不是不想让你高兴。这事我想自己定，定了会告诉你。","en":"Mum, it's not that I don't want you to be happy. I want to decide this myself — I'll tell you when I have."}]},"ja":{"literal":"お母さんが幸せならそれでいいよ。","intent":"本心からの祝福ではない。話題を打ち切るための言葉で、しかも「あなたは自分のことしか見ていない」という棘が残る。","relation":"承諾の形をした終話。母は棘に気づくが、それ以上は続けられない。","emotion":"疲れ、我慢、棘のある従順","confidence":0.86,"replies":[{"zh":"妈，我知道你着急。这事我心里有数，有进展我第一个告诉你。","ja":"お母さん、焦ってるのは分かってる。自分でも考えてるし、進展があったら真っ先に話すよ。"},{"zh":"妈，我不是不想让你高兴。这事我想自己定，定了会告诉你。","ja":"お母さん、喜ばせたくないわけじゃないよ。これは自分で決めたい。決まったら話すから。"}]},"zh":{"literal":"你高兴就行","intent":"不是真在祝她开心，是把「我不想聊这个话题」包成一句好话。话一出口，天就聊死了，还留了一点「你只在乎你自己」的刺。","relation":"把话题关掉的同时留了一根刺：你在乎的是你的面子，不是我。母亲听得出来，但接不下去。","emotion":"疲惫、隐忍、带刺的顺从","confidence":0.86,"replies":[{"zh":"妈，我知道你着急。这事我心里有数，有进展我第一个告诉你。"},{"zh":"妈，我不是不想让你高兴。这事我想自己定，定了会告诉你。"}]}}},
{"id":"c012","sourceId":12,"origin":"v2#12","scene":{"zh":"职场","en":"Workplace","ja":"職場"},"relation":{"zh":"上下级","en":"Boss and subordinate","ja":"上司と部下"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"这个方案周五能给客户看吧？他们已经催两轮了。","en":"这个方案周五能给客户看吧？他们已经催两轮了。","ja":"这个方案周五能给客户看吧？他们已经催两轮了。"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我尽量。","target":"我尽量","core":"我尽量","targetSpeaker":"self","pinyin":"wǒ jǐn liàng","surface":"我会尽最大努力","content":{"en":{"literal":"I'll try my best.","intent":"「Try」 is a promise with an exit built in. It neither accepts nor refuses — it buys Friday. If Friday slips, this sentence was the insurance policy.","relation":"The manager hears a yes; the wording leaves you room. Both sides know the gap is there and neither names it.","emotion":"Pressured, resistant, hedging","confidence":0.88,"replies":[{"zh":"周五只能出前半部分，完整的要到下周二。您看是先给客户看框架，还是整体往后挪？","en":"Friday can cover the first half only; the full version lands next Tuesday. Do you want to show them the framework, or move the whole thing back?"},{"zh":"我按周五排，但只能保证主体部分。周四下班前我给你一个明确的完成度。","en":"I'll plan for Friday, but I can only guarantee the main body. I'll give you an exact percentage by Thursday evening."}]},"ja":{"literal":"できるだけやってみます。","intent":"「できるだけ」は逃げ道つきの約束。引き受けも断りもせず、金曜という期限をとりあえずやり過ごす。間に合わないとき、この一言が保険になる。","relation":"上司には「はい」と聞こえ、文面には余地が残る。双方その隙間を知っていて、名指しはしない。","emotion":"圧力、抵抗、保険をかける","confidence":0.88,"replies":[{"zh":"周五只能出前半部分，完整的要到下周二。您看是先给客户看框架，还是整体往后挪？","ja":"金曜は前半だけで、全部そろうのは来週火曜です。先に骨組みを見せるか、全体を後ろにずらすか、どちらにしますか。"},{"zh":"我按周五排，但只能保证主体部分。周四下班前我给你一个明确的完成度。","ja":"金曜で組むけど、保証できるのは本体だけ。木曜の終業までに、どこまでできるかはっきり伝えるね。"}]},"zh":{"literal":"我会尽最大努力","intent":"「尽量」是不承诺的承诺，既没答应也没拒绝，先把周五这个时间点糊过去。真到交不出来时，这句话就是提前埋好的退路。","relation":"不承诺的承诺。既没答应也没拒绝，把时间点糊过去；真交不出来时，这句就是提前埋的退路。","emotion":"压力、抵触、留后手","confidence":0.88,"replies":[{"zh":"周五只能出前半部分，完整的要到下周二。您看是先给客户看框架，还是整体往后挪？"},{"zh":"我按周五排，但只能保证主体部分。周四下班前我给你一个明确的完成度。"}]}}},
{"id":"c013","sourceId":13,"origin":"v2#13","scene":{"zh":"恋爱","en":"Romance","ja":"恋愛"},"relation":{"zh":"情侣","en":"Couple","ja":"恋人同士"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"你还在生气吗？我刚才说话是有点冲。","en":"你还在生气吗？我刚才说话是有点冲。","ja":"你还在生气吗？我刚才说话是有点冲。"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"没事。","target":"没事","core":"没事","targetSpeaker":"self","pinyin":"méi shì","surface":"没有问题","content":{"en":{"literal":"It's fine.","intent":"Two characters that mean the opposite. It says: something is wrong, it is still wrong, and you're supposed to already know what. The test is whether he asks again — and how.","relation":"An invitation disguised as a dismissal. If he takes it literally, the distance grows by exactly the amount he failed to notice.","emotion":"Hurt, sulking, waiting to be comforted","confidence":0.87,"replies":[{"zh":"我还有点不舒服。你刚才那句话让我觉得你在嫌我烦。","en":"I'm still a bit upset. What you said made me feel like I was being a nuisance."},{"zh":"我说没事，是希望你多问一句。下次你直接抱一下，我可能就真没事了。","en":"When I say it's fine, I'm hoping you'll ask one more time. Next time just hug me first — I probably will be fine."}]},"ja":{"literal":"大丈夫。","intent":"「大丈夫」は逆の意味。何かが引っかかっていて、それはまだ解けていなくて、しかも分かっているのはそっちのはずだ、という合図。もう一度聞いてくるかどうかが試されている。","relation":"追い払う形をした誘い。字面通りに受け取られると、気づかなかった分だけ距離が広がる。","emotion":"傷つき、すねる、なだめてほしい","confidence":0.87,"replies":[{"zh":"我还有点不舒服。你刚才那句话让我觉得你在嫌我烦。","ja":"まだ少し引っかかってる。さっきの言い方だと、迷惑がられてるように感じた。"},{"zh":"我说没事，是希望你多问一句。下次你直接抱一下，我可能就真没事了。","ja":"「大丈夫」って言うときは、もう一回聞いてほしいの。次は先に抱きしめて。たぶん本当に大丈夫になるから。"}]},"zh":{"literal":"没有问题","intent":"嘴上说没事，实际在说「有事，而且你该知道是什么事」。等对方追问，追问不到点上，就是又一次失望。","relation":"「有事，而且你该知道是什么事」。等追问；追问不到点上，就是又一次失望。","emotion":"委屈、赌气、等被哄","confidence":0.87,"replies":[{"zh":"我还有点不舒服。你刚才那句话让我觉得你在嫌我烦。"},{"zh":"我说没事，是希望你多问一句。下次你直接抱一下，我可能就真没事了。"}]}}},
{"id":"c014","sourceId":14,"origin":"v2#14","scene":{"zh":"家庭","en":"Family","ja":"家庭"},"relation":{"zh":"父母与子女","en":"Parent and child","ja":"親子"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"拿着，这两千你收着，自己买点好吃的，别老吃外卖。","en":"拿着，这两千你收着，自己买点好吃的，别老吃外卖。","ja":"拿着，这两千你收着，自己买点好吃的，别老吃外卖。"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"不用不用，我有，您留着自己花。","target":"不用不用","core":"不用不用","targetSpeaker":"self","pinyin":"bú yòng bú yòng","surface":"不需要，不需要","content":{"en":{"literal":"No, no — I'm fine, you keep it.","intent":"The hands push back before the mind has decided. Two rounds of refusal is the toll that has to be paid; taking it instantly would look like it was expected all along.","relation":"A ritual, not a refusal. Both sides know the money changes hands — the script just has to be performed in the right order.","emotion":"Embarrassed, tender, reluctant to take","confidence":0.84,"replies":[{"zh":"那我收下。不过您别老给我们攒着，该给自己买件衣服。","en":"Then I'll take it. But stop saving everything for us — buy yourself a proper coat."},{"zh":"那我拿一半，剩下一半您自己留着。这钱我存着，不动。","en":"I'll take half and you keep the other half. I'll put mine aside, not spend it."}]},"ja":{"literal":"いらないいらない、大丈夫です。","intent":"頭より先に手が拒んでいる。二回断るのがこの場の作法で、それを踏まないと受け取るのが当然のことのように見えてしまう。","relation":"拒否ではなく儀式。お金が渡ることは双方分かっていて、順番どおりに演じる必要がある。","emotion":"照れ、いたわり、遠慮","confidence":0.84,"replies":[{"zh":"那我收下。不过您别老给我们攒着，该给自己买件衣服。","ja":"じゃあもらうね。でも私たちのために貯め込まないで、自分の服を買ってよ。"},{"zh":"那我拿一半，剩下一半您自己留着。这钱我存着，不动。","ja":"半分もらうね、残りは取っておいて。もらった分は使わずに貯めておくから。"}]},"zh":{"literal":"不需要，不需要","intent":"手上已经在推，心里知道推不过。这两声「不用」是必须走的礼数，走完才敢收；收得太快会显得理所当然。","relation":"手上已经在推，心里知道推不过。这两声「不用」是必须走的礼数，走完才敢收。","emotion":"不好意思、心疼、亲近","confidence":0.84,"replies":[{"zh":"那我收下。不过您别老给我们攒着，该给自己买件衣服。"},{"zh":"那我拿一半，剩下一半您自己留着。这钱我存着，不动。"}]}}},
{"id":"c015","sourceId":15,"origin":"v2#15","scene":{"zh":"职场","en":"Workplace","ja":"職場"},"relation":{"zh":"同组同事","en":"Colleagues","ja":"同僚"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"这个表你顺手帮我填一下吧，我这边真排不开，你比我熟。","en":"这个表你顺手帮我填一下吧，我这边真排不开，你比我熟。","ja":"这个表你顺手帮我填一下吧，我这边真排不开，你比我熟。"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"好的呢。","target":"好的呢","core":"好的呢","targetSpeaker":"self","pinyin":"hǎo de ne","surface":"好的（带语气词）","content":{"en":{"literal":"Sure thing~","intent":"The 「呢」 is the tell. Strip it and this is a flat yes; keep it and the sentence turns sweet in a way that isn't friendly. It means: of course it's me again.","relation":"Compliance with a blade wrapped in tissue. He hears a helpful colleague; a Chinese ear hears the sigh underneath.","emotion":"Impatient, passive-aggressive, keeping face","confidence":0.83,"replies":[{"zh":"我可以填，但得排到下午。你手上那部分什么时候能给我？我们对一下时间。","en":"I can do it, but not before this afternoon. When can you get me your part? Let's line up the timing."},{"zh":"行是可以，但我手上这份也急。你先跟组长说一声，让他排个先后。","en":"I can, but mine's urgent too. Tell the team lead first and let him set the order."}]},"ja":{"literal":"はい、いいですよ〜。","intent":"語尾の「呢」が本音。取ればただの承諾、付ければ親しげな皮をかぶった不満になる。つまり「また私かよ」ということ。","relation":"包み紙に包んだ刃物のような承諾。相手には親切な同僚に聞こえ、中国語の耳にはため息が聞こえる。","emotion":"いらだち、嫌味、体裁を保つ","confidence":0.83,"replies":[{"zh":"我可以填，但得排到下午。你手上那部分什么时候能给我？我们对一下时间。","ja":"埋められないことはないけど、午後以降になる。そっちの分はいつもらえる？時間を合わせよう。"},{"zh":"行是可以，但我手上这份也急。你先跟组长说一声，让他排个先后。","ja":"やれなくはないけど、こっちのも急ぎ。先にリーダーに言って、順番を決めてもらって。"}]},"zh":{"literal":"好的（带语气词）","intent":"三个字加一个「呢」，把不情愿裹成热情。对方听着舒服，但听得懂的人知道这话的意思是「怎么又是我」。","relation":"把不情愿裹成热情。听着舒服，但听得懂的人知道这话的意思是「怎么又是我」。","emotion":"不耐烦、阴阳、维持体面","confidence":0.83,"replies":[{"zh":"我可以填，但得排到下午。你手上那部分什么时候能给我？我们对一下时间。"},{"zh":"行是可以，但我手上这份也急。你先跟组长说一声，让他排个先后。"}]}}},
{"id":"c016","sourceId":16,"origin":"v2#16","scene":{"zh":"校园","en":"Campus","ja":"キャンパス"},"relation":{"zh":"师生","en":"Teacher and student","ja":"先生と学生"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"这部分我按自己的思路改了一版，你看看，我觉得差不多了。","en":"这部分我按自己的思路改了一版，你看看，我觉得差不多了。","ja":"这部分我按自己的思路改了一版，你看看，我觉得差不多了。"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"挺好的，就按您这版来吧。","target":"挺好的","core":"挺好的","targetSpeaker":"self","pinyin":"tǐng hǎo de","surface":"很不错","content":{"en":{"literal":"It's pretty good.","intent":"Disagreement, retired. Third round on the same paragraph; explaining it again now costs more than losing the point. 「挺好的」 is not an evaluation — it's a full stop.","relation":"The supervisor hears approval. What's actually being said is: your version wins, and I'm done spending on this.","emotion":"Compromised, tired, giving up on explaining","confidence":0.85,"replies":[{"zh":"整体我同意。只有第二段的结论我想保留原来的说法，其余按您的改。","en":"I agree with it overall. Only the conclusion in section two — I'd like to keep my original wording. The rest goes your way."},{"zh":"我想留一个问题在这儿：第二段的结论我还是偏向原来的写法。您要是同意，我按两版拼一稿。","en":"One thing I want to put on record: I still prefer the original conclusion in section two. If you're open to it, I'll merge both versions."}]},"ja":{"literal":"とてもいいと思います。","intent":"納得はしていない。でも同じ段落で三回目、もう一度説明するコストが、勝ちを譲るコストより高くなった。「挺好的」は評価ではなく終止符。","relation":"指導教員には賛成と聞こえる。実際に言っているのは「あなたの案でいい、私はこれ以上ここに使わない」。","emotion":"妥協、疲労、説明を諦める","confidence":0.85,"replies":[{"zh":"整体我同意。只有第二段的结论我想保留原来的说法，其余按您的改。","ja":"全体は同意します。ただ第二段落の結論だけ、元の言い方を残したい。ほかはご案のとおりに直します。"},{"zh":"我想留一个问题在这儿：第二段的结论我还是偏向原来的写法。您要是同意，我按两版拼一稿。","ja":"一つだけ記録に残したいです。第二段落の結論は、やはり元の書き方に戻したい。よければ二案を統合して一稿にします。"}]},"zh":{"literal":"很不错","intent":"心里不认同，但已经改到第三轮，再讲一遍成本太高。「挺好的」是结束讨论的信号，不是评价。","relation":"改到第三轮，再讲一遍成本太高。「挺好的」是结束讨论的信号，不是评价。","emotion":"妥协、疲惫、放弃解释","confidence":0.85,"replies":[{"zh":"整体我同意。只有第二段的结论我想保留原来的说法，其余按您的改。"},{"zh":"我想留一个问题在这儿：第二段的结论我还是偏向原来的写法。您要是同意，我按两版拼一稿。"}]}}},
{"id":"c017","sourceId":17,"origin":"v2#17","scene":{"zh":"家庭","en":"Family","ja":"家庭"},"relation":{"zh":"亲戚","en":"Relatives","ja":"親戚"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"听说你换工作了？现在一个月能拿多少啊？","en":"听说你换工作了？现在一个月能拿多少啊？","ja":"听说你换工作了？现在一个月能拿多少啊？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"还行吧，够花。","target":"还行吧","core":"还行吧","targetSpeaker":"self","pinyin":"hái xíng ba","surface":"还可以吧","content":{"en":{"literal":"It's okay, I guess — enough to get by.","intent":"The number stays in your pocket. 「还行」 is true and empty at the same time: no lie to catch you on, no figure to put next to the neighbour's kid's.","relation":"A wall built out of politeness. She can't push without looking nosy, and the subject has already been changed.","emotion":"Guarded, polite, mildly annoyed","confidence":0.86,"replies":[{"zh":"够日常开销，具体就不细说了。您最近身体怎么样？","en":"Covers the monthly bills — I won't go into figures. How's your health been lately?"},{"zh":"够自己花，不跟人比。表姐那边最近怎么样？","en":"Enough for me, and I'm not comparing. How's my cousin doing these days?"}]},"ja":{"literal":"まあまあかな、暮らせる程度。","intent":"数字は出さない。出せば必ず比較されるから。「还行」は嘘をつかず、かつ比較できる情報を一ミリも渡していない。","relation":"礼儀で作った壁。詮索好きに見えない限り、それ以上は踏み込めない。しかも話題はもう移してある。","emotion":"警戒、礼儀、軽いいらだち","confidence":0.86,"replies":[{"zh":"够日常开销，具体就不细说了。您最近身体怎么样？","ja":"生活費は足りてます。細かい数字は控えますね。最近お体どうですか。"},{"zh":"够自己花，不跟人比。表姐那边最近怎么样？","ja":"自分の分は足りてるし、人と比べてないよ。いとこは最近どう？"}]},"zh":{"literal":"还可以吧","intent":"不是不肯说数字，是不想被拿去比较。「还行」既没撒谎，也没交出任何可以被比较的信息。","relation":"不是不肯说数字，是不想被拿去比较。「还行」既没撒谎，也没交出任何可以被比较的信息。","emotion":"戒备、礼貌、轻微不耐","confidence":0.86,"replies":[{"zh":"够日常开销，具体就不细说了。您最近身体怎么样？"},{"zh":"够自己花，不跟人比。表姐那边最近怎么样？"}]}}},
{"id":"c018","sourceId":18,"origin":"v2#18","scene":{"zh":"家庭","en":"Family","ja":"家庭"},"relation":{"zh":"父母与子女","en":"Parent and child","ja":"親子"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"你是哥哥，弟弟还小，这个玩具就让给他吧。","en":"你是哥哥，弟弟还小，这个玩具就让给他吧。","ja":"你是哥哥，弟弟还小，这个玩具就让给他吧。"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"行吧。","target":"行吧","core":"行吧","targetSpeaker":"self","pinyin":"xíng ba","surface":"好吧","content":{"en":{"literal":"Alright then.","intent":"You can't talk back in front of the elders, so this one goes down hard. What's being handed over isn't a toy — it's the question of why it is always you.","relation":"An order obeyed and recorded. The score is kept silently, and it does not reset.","emotion":"Defiant, wronged, anger under pressure","confidence":0.88,"replies":[{"zh":"这次我让。不过妈，下次能不能也问问他愿不愿意让？","en":"I'll let him have it this time. But Mum — next time, could you ask him whether he's willing to give something up too?"},{"zh":"这次我给他。不过下次能不能先问问我？我也想被让一次。","en":"I'll give it to him this time. But next time, could you ask me first? I'd like to be the one who gets let off."}]},"ja":{"literal":"はい、わかりました。","intent":"年長者の前では口答えできない。だから飲み込むしかない。譲っているのはおもちゃではなく、「なぜいつも自分なのか」という問い。","relation":"従った、という記録。点数は黙ってつけられ、リセットはされない。","emotion":"不服、理不尽、抑えた怒り","confidence":0.88,"replies":[{"zh":"这次我让。不过妈，下次能不能也问问他愿不愿意让？","ja":"今回は譲るよ。でもお母さん、次はあの子にも譲る気があるか聞いてくれない？"},{"zh":"这次我给他。不过下次能不能先问问我？我也想被让一次。","ja":"今回はあげる。でも次は先に聞いてくれない？こっちも譲られてみたい。"}]},"zh":{"literal":"好吧","intent":"在长辈面前不能顶嘴，这声「行吧」是咽下去的。但让出去的不是玩具，是「凭什么总是我让」这件事。","relation":"在长辈面前不能顶嘴，这声「行吧」是咽下去的。让出去的不是玩具，是「凭什么总是我让」这件事。","emotion":"不服、委屈、压着的火","confidence":0.88,"replies":[{"zh":"这次我让。不过妈，下次能不能也问问他愿不愿意让？"},{"zh":"这次我给他。不过下次能不能先问问我？我也想被让一次。"}]}}},
{"id":"c019","sourceId":19,"origin":"v2#19","scene":{"zh":"职场","en":"Workplace","ja":"職場"},"relation":{"zh":"上下级","en":"Boss and subordinate","ja":"上司と部下"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"这个方案先按我说的改，你的想法下次再说。","en":"这个方案先按我说的改，你的想法下次再说。","ja":"这个方案先按我说的改，你的想法下次再说。"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"算了。","target":"算了","core":"算了","targetSpeaker":"self","pinyin":"suàn le","surface":"不再计较了","content":{"en":{"literal":"Forget it.","intent":"It isn't the proposal being dropped — it's the attempt to convince anyone in this room. The two characters shut the argument down and quietly shrink the willingness to speak up next time.","relation":"Compliance that costs the team something invisible. The next meeting will have one fewer voice in it.","emotion":"Disappointed, chilled, shutting down","confidence":0.89,"replies":[{"zh":"我尊重这个决定。不过我想把担心写进会议记录，出问题时好复盘。","en":"I respect the call. But I'd like my concern written into the minutes, so we can review it if something goes wrong."},{"zh":"行，我改。但我保留意见，邮件里我会写清楚风险点。","en":"Fine, I'll change it. But I'm registering a dissent — I'll spell out the risks in an email."}]},"ja":{"literal":"もういいです。","intent":"投げたのは企画ではなく、この部屋で誰かを説得する試み。二文字で議論の扉を閉め、同時に「次に口を開く意欲」も少し削っている。","relation":"従順に見えて、チームは静かに損をしている。次の会議では、声が一つ減る。","emotion":"失望、冷め、口を閉じる","confidence":0.89,"replies":[{"zh":"我尊重这个决定。不过我想把担心写进会议记录，出问题时好复盘。","ja":"決定には従います。ただ、懸念は議事録に残したい。問題が起きたときに検証できるように。"},{"zh":"行，我改。但我保留意见，邮件里我会写清楚风险点。","ja":"わかりました、直します。ただ、意見は保留します。リスクはメールで明確に書いておきます。"}]},"zh":{"literal":"不再计较了","intent":"不是放弃这个方案，是放弃在这间屋子里说服对方。「算了」把争辩的门关上，也把下次开口的意愿一起关小了。","relation":"放弃的不是方案，是在这间屋子里说服对方。「算了」把争辩的门关上，也把下次开口的意愿关小。","emotion":"失望、心凉、闭嘴","confidence":0.89,"replies":[{"zh":"我尊重这个决定。不过我想把担心写进会议记录，出问题时好复盘。"},{"zh":"行，我改。但我保留意见，邮件里我会写清楚风险点。"}]}}},
{"id":"c020","sourceId":20,"origin":"v2#20","scene":{"zh":"家庭","en":"Family","ja":"家庭"},"relation":{"zh":"父母与子女","en":"Parent and child","ja":"親子"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"公务员报名这周截止，你把名报了吧，稳定。","en":"公务员报名这周截止，你把名报了吧，稳定。","ja":"公务员报名这周截止，你把名报了吧，稳定。"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我再看看。","target":"再看看","core":"再看看","targetSpeaker":"self","pinyin":"zài kàn kan","surface":"我再看一看","content":{"en":{"literal":"I'll take another look.","intent":"You're not going to apply, and you know saying so starts a fight. 「再看看」 pushes the conflict into the future, and gets read on the other end as 'there's still a chance'.","relation":"A delay both sides read differently. They hear hope; you're buying weeks.","emotion":"Cornered, stalling, avoiding a fight","confidence":0.87,"replies":[{"zh":"爸，我不想考公。我想先把现在这行做两年，做不出成绩我再考虑。","en":"Dad, I don't want to sit the civil service exam. Give me two years in what I'm doing now — if it goes nowhere, I'll reconsider."},{"zh":"爸，这事我想清楚再答复你。给我到月底，行吗？","en":"Dad, let me think it through properly and then answer you. Give me till the end of the month?"}]},"ja":{"literal":"もう少し見てみる。","intent":"受ける気はない。でもはっきり言えば喧嘩になる。「再看看」は衝突を未来に押しやり、相手には「まだ可能性がある」と読まれる。","relation":"先延ばしの読み違い。向こうは希望を聞き、こちらは数週間を買っている。","emotion":"追い詰められ、先延ばし、喧嘩を避ける","confidence":0.87,"replies":[{"zh":"爸，我不想考公。我想先把现在这行做两年，做不出成绩我再考虑。","ja":"お父さん、公務員は受けたくない。今の仕事を二年やってみたい。結果が出なければ考え直す。"},{"zh":"爸，这事我想清楚再答复你。给我到月底，行吗？","ja":"お父さん、ちゃんと考えてから返事する。今月末まで待ってくれる？"}]},"zh":{"literal":"我再看一看","intent":"明确不想报，但知道直说会吵起来。「再看看」把冲突推到以后，父母那边会当成「还有戏」。","relation":"明确不想报，但知道直说会吵起来。「再看看」把冲突推到以后，父母那边会当成「还有戏」。","emotion":"为难、拖延、不想吵","confidence":0.87,"replies":[{"zh":"爸，我不想考公。我想先把现在这行做两年，做不出成绩我再考虑。"},{"zh":"爸，这事我想清楚再答复你。给我到月底，行吗？"}]}}},
{"id":"c021","sourceId":21,"origin":"c27#1","scene":{"zh":"宿舍","en":"Dorm","ja":"寮"},"relation":{"zh":"同宿舍室友","en":"Roommates","ja":"ルームメイト"},"speaker":{"zh":"对方","en":"They","ja":"相手"},"context":null,"contextSpeaker":null,"zh":"周末又要查寝啊……行吧。","target":"行吧","core":"行吧","targetSpeaker":"other","pinyin":"xíng ba","surface":"OK then.","content":{"zh":{"literal":"OK then.","intent":"表面接受，实际对安排不满又觉得争不过，只能无奈妥协","relation":"","emotion":"无奈、憋屈","confidence":0.8,"replies":[{"zh":"你是不是周末本来有安排？要不咱们一起问问宿管，能不能调一批？"}]}}},
{"id":"c022","sourceId":22,"origin":"c27#2","scene":{"zh":"宿舍","en":"Dorm","ja":"寮"},"relation":{"zh":"同宿舍室友","en":"Roommates","ja":"ルームメイト"},"speaker":{"zh":"对方","en":"They","ja":"相手"},"context":{"zh":"晚上点外卖，你想吃啥？","en":"晚上点外卖，你想吃啥？","ja":"晚上点外卖，你想吃啥？"},"contextSpeaker":{"zh":"我","en":"You","ja":"あなた"},"zh":"随便，你们定就行。","target":"随便","core":"随便","targetSpeaker":"other","pinyin":"suí biàn","surface":"Whatever.","content":{"zh":{"literal":"Whatever.","intent":"嘴上说随便，其实心里有偏好，只是懒得反复沟通或觉得说了不算","relation":"","emotion":"敷衍、失落","confidence":0.8,"replies":[{"zh":"黄焖鸡、麻辣烫、炒饭三选一，你挑一个我就下单。"}]}}},
{"id":"c023","sourceId":23,"origin":"c27#3","scene":{"zh":"宿舍","en":"Dorm","ja":"寮"},"relation":{"zh":"同宿舍室友","en":"Roommates","ja":"ルームメイト"},"speaker":{"zh":"对方","en":"They","ja":"相手"},"context":{"zh":"帮我看看这份社团招新海报，做得怎么样？","en":"帮我看看这份社团招新海报，做得怎么样？","ja":"帮我看看这份社团招新海报，做得怎么样？"},"contextSpeaker":{"zh":"我","en":"You","ja":"あなた"},"zh":"嗯……挺好的。","target":"挺好的","core":"挺好的","targetSpeaker":"other","pinyin":"tǐng hǎo de","surface":"It's pretty good.","content":{"zh":{"literal":"It's pretty good.","intent":"其实觉得一般或没认真看，用笼统夸奖结束话题，不想深入点评","relation":"","emotion":"心不在焉、不好意思泼冷水","confidence":0.8,"replies":[{"zh":"别客气，你指一个最想改的地方，我今晚就调。"}]}}},
{"id":"c024","sourceId":24,"origin":"c27#4","scene":{"zh":"线上","en":"Online chat","ja":"オンライン"},"relation":{"zh":"情侣","en":"Couple","ja":"恋人同士"},"speaker":{"zh":"对方","en":"They","ja":"相手"},"context":null,"contextSpeaker":null,"zh":"不聊了，我先睡了，晚安。","target":"我先睡了","core":"我先睡了","targetSpeaker":"other","pinyin":"","surface":"I'm going to bed now.","content":{"zh":{"literal":"I'm going to bed now.","intent":"不是真的困，是想结束这段聊天，话题已经让TA失去兴趣","relation":"","emotion":"倦怠、想抽离","confidence":0.8,"replies":[{"zh":"好，晚安，明天聊。"}]}}},
{"id":"c025","sourceId":25,"origin":"c27#5","scene":{"zh":"职场","en":"Workplace","ja":"職場"},"relation":{"zh":"同组同事","en":"Colleagues","ja":"同僚"},"speaker":{"zh":"对方","en":"They","ja":"相手"},"context":{"zh":"哥，能帮我看看这份报表哪里出问题了吗？数据老对不上。","en":"哥，能帮我看看这份报表哪里出问题了吗？数据老对不上。","ja":"哥，能帮我看看这份报表哪里出问题了吗？数据老对不上。"},"contextSpeaker":{"zh":"我","en":"You","ja":"あなた"},"zh":"哎呀，最近手头也忙，改天吧，改天我一定帮你看。","target":"改天吧","core":"改天吧","targetSpeaker":"other","pinyin":"","surface":"Another day.","content":{"zh":{"literal":"Another day.","intent":"不想帮，又不便直接拒绝，用没有具体日期的承诺把事情悬置","relation":"","emotion":"为难、想脱身","confidence":0.8,"replies":[{"zh":"你哪天方便？我把文件整理好，十分钟内能看完，提前放你桌上。"}]}}},
{"id":"c026","sourceId":26,"origin":"c27#6","scene":{"zh":"职场","en":"Workplace","ja":"職場"},"relation":{"zh":"同组同事","en":"Colleagues","ja":"同僚"},"speaker":{"zh":"对方","en":"They","ja":"相手"},"context":{"zh":"咱们组要不要一起拼那个下午茶团购？挺划算的。","en":"咱们组要不要一起拼那个下午茶团购？挺划算的。","ja":"咱们组要不要一起拼那个下午茶团购？挺划算的。"},"contextSpeaker":{"zh":"我","en":"You","ja":"あなた"},"zh":"呃……我考虑一下。","target":"我考虑一下","core":"我考虑一下","targetSpeaker":"other","pinyin":"","surface":"Let me think about it.","content":{"zh":{"literal":"Let me think about it.","intent":"不想要，但碍于同事情面不好直接说不，用拖延淡化拒绝","relation":"","emotion":"勉强、怕伤和气","confidence":0.8,"replies":[{"zh":"没事，不着急，你要是不感兴趣也完全 OK，别有压力。"}]}}},
{"id":"c027","sourceId":27,"origin":"c27#7","scene":{"zh":"职场","en":"Workplace","ja":"職場"},"relation":{"zh":"上下级","en":"Boss and subordinate","ja":"上司と部下"},"speaker":{"zh":"对方","en":"They","ja":"相手"},"context":null,"contextSpeaker":null,"zh":"（晚上九点，领导路过工位）还没走呢？辛苦了，早点回去休息吧。","target":"辛苦了","core":"辛苦了","targetSpeaker":"other","pinyin":"","surface":"Thanks for your hard work.","content":{"zh":{"literal":"Thanks for your hard work.","intent":"客套之外是明确的收工信号：今天的事到此为止，你可以走了，再耗着反而显得不分轻重","relation":"","emotion":"客套、体恤","confidence":0.8,"replies":[{"zh":"谢谢领导，那我把电脑带回去，剩下的明天继续。"}]}}},
{"id":"c028","sourceId":28,"origin":"c27#8","scene":{"zh":"职场","en":"Workplace","ja":"職場"},"relation":{"zh":"上下级","en":"Boss and subordinate","ja":"上司と部下"},"speaker":{"zh":"对方","en":"They","ja":"相手"},"context":{"zh":"领导，方案我改到第三版了，您看还有哪里要调整？","en":"领导，方案我改到第三版了，您看还有哪里要调整？","ja":"领导，方案我改到第三版了，您看还有哪里要调整？"},"contextSpeaker":{"zh":"我","en":"You","ja":"あなた"},"zh":"嗯，看到了，你先忙。","target":"你先忙","core":"你先忙","targetSpeaker":"other","pinyin":"","surface":"You go ahead with your work.","content":{"zh":{"literal":"You go ahead with your work.","intent":"现在不想看、不想展开讨论，也可能是暗示'这种程度的事你自己拿主意'","relation":"","emotion":"疲惫、略带不耐","confidence":0.8,"replies":[{"zh":"好的，那我明天上午十点带着打印稿来您办公室，占用五分钟就行。"}]}}},
{"id":"c029","sourceId":29,"origin":"c27#9","scene":{"zh":"朋友","en":"Friends","ja":"友人"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"对方","en":"They","ja":"相手"},"context":null,"contextSpeaker":null,"zh":"（散场告别时握着你的手）有空再聊啊！常联系！","target":"有空再聊","core":"有空再聊","targetSpeaker":"other","pinyin":"","surface":"Let's chat when we're free.","content":{"zh":{"literal":"Let's chat when we're free.","intent":"纯粹的客套收尾，维系关系的热络姿态，并没有真的打算约时间","relation":"","emotion":"客气、体面","confidence":0.8,"replies":[{"zh":"好，常联系！"}]}}},
{"id":"c030","sourceId":30,"origin":"c27#10","scene":{"zh":"恋爱","en":"Romance","ja":"恋愛"},"relation":{"zh":"情侣","en":"Couple","ja":"恋人同士"},"speaker":{"zh":"对方","en":"They","ja":"相手"},"context":{"zh":"你怎么不说话了？是不是生气了？","en":"你怎么不说话了？是不是生气了？","ja":"你怎么不说话了？是不是生气了？"},"contextSpeaker":{"zh":"我","en":"You","ja":"あなた"},"zh":"没有，我没事。","target":"没事","core":"没事","targetSpeaker":"other","pinyin":"méi shì","surface":"I'm fine.","content":{"zh":{"literal":"I'm fine.","intent":"非常生气或委屈，但不想直说，等你主动觉察和追问，此时当真就是灾难","relation":"","emotion":"委屈、失望、等待被哄","confidence":0.8,"replies":[{"zh":"我感觉到你不开心，是不是我刚才那句话不合适？你说出来，我想听。"}]}}},
{"id":"c031","sourceId":31,"origin":"c27#11","scene":{"zh":"家庭","en":"Family","ja":"家庭"},"relation":{"zh":"父母与子女","en":"Parent and child","ja":"親子"},"speaker":{"zh":"对方","en":"They","ja":"相手"},"context":{"zh":"妈，这有家本地菜馆评价特别高，咱们进去吃吧？","en":"妈，这有家本地菜馆评价特别高，咱们进去吃吧？","ja":"妈，这有家本地菜馆评价特别高，咱们进去吃吧？"},"contextSpeaker":{"zh":"我","en":"You","ja":"あなた"},"zh":"不用不用，我不饿，刚在车上吃过零食了，你们吃。","target":"我不饿","core":"我不饿","targetSpeaker":"other","pinyin":"","surface":"I'm not hungry.","content":{"zh":{"literal":"I'm not hungry.","intent":"不是不饿，是看了眼菜单价格舍不得，用'不饿'替你省钱，也给自己省尴尬","relation":"","emotion":"局促、心疼钱","confidence":0.8,"replies":[{"zh":"妈，这家我看过团购，三个菜才五十多，比家里还便宜，来都来了。"}]}}},
{"id":"c032","sourceId":32,"origin":"c27#12","scene":{"zh":"家庭","en":"Family","ja":"家庭"},"relation":{"zh":"家人","en":"Family","ja":"家族"},"speaker":{"zh":"对方","en":"They","ja":"相手"},"context":null,"contextSpeaker":null,"zh":"（白天吵架后，晚饭时）你们吃吧，我不吃了。","target":"你们吃吧","core":"你们吃吧","targetSpeaker":"other","pinyin":"","surface":"You guys go ahead and eat.","content":{"zh":{"literal":"You guys go ahead and eat.","intent":"还在生气，用不吃饭表达抗议，其实等你递台阶、等一句软话","relation":"","emotion":"生气、委屈、期待和解","confidence":0.8,"replies":[{"zh":"我给你盛了碗汤放桌上了，凉了就不好喝了，多少喝一口。"}]}}},
{"id":"c033","sourceId":33,"origin":"c27#13","scene":{"zh":"家庭","en":"Family","ja":"家庭"},"relation":{"zh":"家人","en":"Family","ja":"家族"},"speaker":{"zh":"对方","en":"They","ja":"相手"},"context":{"zh":"我来弄吧，你歇着。","en":"我来弄吧，你歇着。","ja":"我来弄吧，你歇着。"},"contextSpeaker":{"zh":"我","en":"You","ja":"あなた"},"zh":"（看我把碗又打碎一个之后）……算了，我自己来吧。","target":"我自己来吧","core":"我自己来吧","targetSpeaker":"other","pinyin":"","surface":"I'll do it myself.","content":{"zh":{"literal":"I'll do it myself.","intent":"不是嫌你笨，是对'指望你'这件事彻底失望，收回信任自己扛","relation":"","emotion":"失望、心累","confidence":0.8,"replies":[{"zh":"这次是我毛手毛脚了，我再试最后一次，还不行就换你来，行不？"}]}}},
{"id":"c034","sourceId":34,"origin":"c27#14","scene":{"zh":"恋爱","en":"Romance","ja":"恋愛"},"relation":{"zh":"情侣","en":"Couple","ja":"恋人同士"},"speaker":{"zh":"对方","en":"They","ja":"相手"},"context":{"zh":"多喝热水。","en":"多喝热水。","ja":"多喝热水。"},"contextSpeaker":{"zh":"我","en":"You","ja":"あなた"},"zh":"呵呵，你真贴心。","target":"你真贴心","core":"你真贴心","targetSpeaker":"other","pinyin":"","surface":"You're so sweet.","content":{"zh":{"literal":"You're so sweet.","intent":"反讽。对'多喝热水'式敷衍的强烈不满：你要是上点心，就该有实际行动","relation":"","emotion":"失望、讽刺、窝火","confidence":0.8,"replies":[{"zh":"我刚在楼下便利店，红糖姜茶和暖宝宝二选一还是都要？五分钟到。"}]}}},
{"id":"c035","sourceId":35,"origin":"c27#15","scene":{"zh":"线上","en":"Online chat","ja":"オンライン"},"relation":{"zh":"情侣","en":"Couple","ja":"恋人同士"},"speaker":{"zh":"对方","en":"They","ja":"相手"},"context":null,"contextSpeaker":null,"zh":"我去洗澡了。","target":"我去洗澡了","core":"我去洗澡了","targetSpeaker":"other","pinyin":"","surface":"I'm going to take a shower.","content":{"zh":{"literal":"I'm going to take a shower.","intent":"想结束这段聊天又不便明说，洗澡是最体面的下线理由","relation":"","emotion":"兴致缺缺、想脱身","confidence":0.8,"replies":[{"zh":"好，去吧。"}]}}},
{"id":"c036","sourceId":36,"origin":"c27#16","scene":{"zh":"线上","en":"Online chat","ja":"オンライン"},"relation":{"zh":"朋友","en":"Friends","ja":"友人"},"speaker":{"zh":"对方","en":"They","ja":"相手"},"context":{"zh":"（发去大段文字+九张图）今天在路上碰见一只戴墨镜的柯基，笑死我了，你看看！","en":"（发去大段文字+九张图）今天在路上碰见一只戴墨镜的柯基，笑死我了，你看看！","ja":"（发去大段文字+九张图）今天在路上碰见一只戴墨镜的柯基，笑死我了，你看看！"},"contextSpeaker":{"zh":"我","en":"You","ja":"あなた"},"zh":"哦。","target":"哦","core":"哦","targetSpeaker":"other","pinyin":"","surface":"Oh.","content":{"zh":{"literal":"Oh.","intent":"不感兴趣或在忙，用最低成本的回应暗示'别说了'，继续倾诉只会更尴尬","relation":"","emotion":"冷淡、心不在焉","confidence":0.8,"replies":[{"zh":"看来你在忙，先不打扰啦，回头见。"}]}}},
{"id":"c037","sourceId":37,"origin":"c27#17","scene":{"zh":"恋爱","en":"Romance","ja":"恋愛"},"relation":{"zh":"情侣","en":"Couple","ja":"恋人同士"},"speaker":{"zh":"对方","en":"They","ja":"相手"},"context":{"zh":"周末去爬山还是看电影？你选。","en":"周末去爬山还是看电影？你选。","ja":"周末去爬山还是看电影？你选。"},"contextSpeaker":{"zh":"我","en":"You","ja":"あなた"},"zh":"随便你，你决定就好。","target":"随便你","core":"随便你","targetSpeaker":"other","pinyin":"","surface":"Up to you.","content":{"zh":{"literal":"Up to you.","intent":"生气了。真实含义是'反正我说什么你也不当回事'，此刻再自顾自做决定等于火上浇油","relation":"","emotion":"生气、失望、消极抵抗","confidence":0.8,"replies":[{"zh":"我感觉你有点不开心，是不是我最近很多事都自己拍板了？这次你说了算，我都配合。"}]}}},
{"id":"c038","sourceId":38,"origin":"c27#18","scene":{"zh":"线上","en":"Online chat","ja":"オンライン"},"relation":{"zh":"朋友","en":"Friends","ja":"友人"},"speaker":{"zh":"对方","en":"They","ja":"相手"},"context":null,"contextSpeaker":null,"zh":"在吗？","target":"在吗","core":"在吗","targetSpeaker":"other","pinyin":"","surface":"Are you there?","content":{"zh":{"literal":"Are you there?","intent":"有难处想开口（多半是借钱或求助），'在吗'是鼓起勇气前的试探，你的过度反应会增加TA开口的负担","relation":"","emotion":"犹豫、忐忑、不好意思","confidence":0.8,"replies":[{"zh":"在的，你慢慢说，我今天正好有空。"}]}}},
{"id":"c039","sourceId":39,"origin":"c27#19","scene":{"zh":"线上","en":"Online chat","ja":"オンライン"},"relation":{"zh":"朋友","en":"Friends","ja":"友人"},"speaker":{"zh":"对方","en":"They","ja":"相手"},"context":{"zh":"科三一把过了！教练都夸我有天赋！","en":"科三一把过了！教练都夸我有天赋！","ja":"科三一把过了！教练都夸我有天赋！"},"contextSpeaker":{"zh":"我","en":"You","ja":"あなた"},"zh":"呵呵，厉害啊。","target":"呵呵","core":"呵呵","targetSpeaker":"other","pinyin":"","surface":"Heh heh.","content":{"zh":{"literal":"Heh heh.","intent":"不以为然甚至有点酸，用干笑敷衍，对话越往下比越尴尬","relation":"","emotion":"不屑、微微嫉妒","confidence":0.8,"replies":[{"zh":"你最近在忙啥呢？上次听你说项目上的事，后来咋样了？"}]}}},
{"id":"c040","sourceId":40,"origin":"c27#20","scene":{"zh":"朋友","en":"Friends","ja":"友人"},"relation":{"zh":"朋友","en":"Friends","ja":"友人"},"speaker":{"zh":"对方","en":"They","ja":"相手"},"context":{"zh":"周六来我家聚餐不？老张老李都来，就差你了。","en":"周六来我家聚餐不？老张老李都来，就差你了。","ja":"周六来我家聚餐不？老张老李都来，就差你了。"},"contextSpeaker":{"zh":"我","en":"You","ja":"あなた"},"zh":"哎呀，周六可能有点事，下次一定！下次我组局！","target":"下次一定","core":"下次一定","targetSpeaker":"other","pinyin":"","surface":"Next time for sure.","content":{"zh":{"literal":"Next time for sure.","intent":"不想来又不愿显得生分，用一个永远不会兑现的'下次'维持关系热度","relation":"","emotion":"客气、想婉拒","confidence":0.8,"replies":[{"zh":"哈哈行，那这顿先给你留着。"}]}}},
{"id":"c041","sourceId":41,"origin":"c27#21","scene":{"zh":"朋友","en":"Friends","ja":"友人"},"relation":{"zh":"朋友","en":"Friends","ja":"友人"},"speaker":{"zh":"对方","en":"They","ja":"相手"},"context":null,"contextSpeaker":null,"zh":"（旅行前一天）攻略你定就行，酒店、路线我都没意见，都行。","target":"都行","core":"都行","targetSpeaker":"other","pinyin":"","surface":"Either works.","content":{"zh":{"literal":"Either works.","intent":"可能是真随和，也可能是'反正说了也不算'的失落——行程里全程沉默说明是后者","relation":"","emotion":"被忽略的失落、兴致不高","confidence":0.8,"replies":[{"zh":"海滩日和古镇日只能留一个，你来定，订了就不改。"}]}}},
{"id":"c042","sourceId":42,"origin":"c27#22","scene":{"zh":"家庭","en":"Family","ja":"家庭"},"relation":{"zh":"亲戚","en":"Relatives","ja":"親戚"},"speaker":{"zh":"对方","en":"They","ja":"相手"},"context":{"zh":"叔，我想创业缺点周转资金，您看能不能借我五万？","en":"叔，我想创业缺点周转资金，您看能不能借我五万？","ja":"叔，我想创业缺点周转资金，您看能不能借我五万？"},"contextSpeaker":{"zh":"我","en":"You","ja":"あなた"},"zh":"（放下茶杯）呃……这个，再说吧，最近生意不好做，我手里也紧。","target":"再说吧","core":"再说吧","targetSpeaker":"other","pinyin":"","surface":"We'll talk about it later.","content":{"zh":{"literal":"We'll talk about it later.","intent":"不想借，又怕把亲戚关系说僵，用'再说'无限期搁置，其实就是拒绝","relation":"","emotion":"为难、防备","confidence":0.8,"replies":[{"zh":"我理解，大家都不容易，那我再想别的办法。"}]}}},
{"id":"c043","sourceId":43,"origin":"c27#23","scene":{"zh":"家庭","en":"Family","ja":"家庭"},"relation":{"zh":"夫妻","en":"Married couple","ja":"夫婦"},"speaker":{"zh":"对方","en":"They","ja":"相手"},"context":{"zh":"隔壁老王家提新车了，咱们要不也换一辆？","en":"隔壁老王家提新车了，咱们要不也换一辆？","ja":"隔壁老王家提新车了，咱们要不也换一辆？"},"contextSpeaker":{"zh":"我","en":"You","ja":"あなた"},"zh":"换车？有钱再说吧。","target":"有钱再说","core":"有钱再说","targetSpeaker":"other","pinyin":"","surface":"We'll see when we have money.","content":{"zh":{"literal":"We'll see when we have money.","intent":"不是没钱，是觉得不该花这笔钱——对未来收入没安全感，或认为这是攀比消费","relation":"","emotion":"抗拒、缺乏安全感","confidence":0.8,"replies":[{"zh":"好，那咱们定个目标：存款到多少、且不影响孩子学费，再认真讨论这台车。"}]}}},
{"id":"c044","sourceId":44,"origin":"c27#24","scene":{"zh":"家庭","en":"Family","ja":"家庭"},"relation":{"zh":"亲戚","en":"Relatives","ja":"親戚"},"speaker":{"zh":"对方","en":"They","ja":"相手"},"context":null,"contextSpeaker":null,"zh":"（晚上九点，亲戚家沙发上）哎呀，时间不早了。","target":"时间不早了","core":"时间不早了","targetSpeaker":"other","pinyin":"","surface":"It's getting late.","content":{"zh":{"literal":"It's getting late.","intent":"主人在送客：家务要收、要洗漱、想休息，只是不好意思直接下逐客令","relation":"","emotion":"疲惫、客气的催促","confidence":0.8,"replies":[{"zh":"是哦，那我不打扰了，改天你们来我这儿，我露一手。"}]}}},
{"id":"c045","sourceId":45,"origin":"c27#25","scene":{"zh":"职场","en":"Workplace","ja":"職場"},"relation":{"zh":"顾客与服务者","en":"Customer and staff","ja":"客と店員"},"speaker":{"zh":"对方","en":"They","ja":"相手"},"context":{"zh":"这款保养套餐今天定还送两次免费保养，特别划算。","en":"这款保养套餐今天定还送两次免费保养，特别划算。","ja":"这款保养套餐今天定还送两次免费保养，特别划算。"},"contextSpeaker":{"zh":"我","en":"You","ja":"あなた"},"zh":"嗯……我回去跟家里人商量一下。","target":"跟家里人商量一下","core":"商量一下","targetSpeaker":"other","pinyin":"","surface":"I'll discuss it with my family.","content":{"zh":{"literal":"I'll discuss it with my family.","intent":"委婉拒绝的托词：既不想买又不想当面说'不'，'商量'就是体面的退场词","relation":"","emotion":"抵触、想脱身","confidence":0.8,"replies":[{"zh":"应该的，大事儿是该商量。资料我放您这儿，商量好了随时找我。"}]}}},
{"id":"c046","sourceId":46,"origin":"c27#26","scene":{"zh":"朋友","en":"Friends","ja":"友人"},"relation":{"zh":"朋友","en":"Friends","ja":"友人"},"speaker":{"zh":"对方","en":"They","ja":"相手"},"context":null,"contextSpeaker":null,"zh":"（饭桌上，看着我和另一个人聊得火热）你俩关系真好啊。","target":"你俩关系真好啊","core":"你俩关系真好啊","targetSpeaker":"other","pinyin":"","surface":"You two are really close.","content":{"zh":{"literal":"You two are really close.","intent":"阴阳怪气：三个人聚会却总被晾在一边，用夸奖包装'我也在，能不能带上我'的失落","relation":"","emotion":"被冷落、酸溜溜","confidence":0.8,"replies":[{"zh":"哪有，要不是你组这个局，我俩十年都凑不齐。来，说说你上次提的那家火锅，咱们现在就定时间去。"}]}}},
{"id":"c047","sourceId":47,"origin":"c27#27","scene":{"zh":"消费","en":"Shopping","ja":"買い物"},"relation":{"zh":"朋友","en":"Friends","ja":"友人"},"speaker":{"zh":"对方","en":"They","ja":"相手"},"context":null,"contextSpeaker":null,"zh":"（在专柜前停了很久，摸了摸包）这个……挺贵的吧？","target":"挺贵的吧","core":"挺贵的吧","targetSpeaker":"other","pinyin":"","surface":"It's quite expensive, right?","content":{"zh":{"literal":"It's quite expensive, right?","intent":"明明很喜欢，用'贵'来掩饰心动、试探你的态度，也在等一句'喜欢就试试'","relation":"","emotion":"心动、纠结、不好意思","confidence":0.8,"replies":[{"zh":"试试呗，试试又不要钱。"}]}}},
{"id":"c048","sourceId":48,"origin":"p100#1","scene":{"zh":"宿舍","en":"Dorm","ja":"寮"},"relation":{"zh":"同宿舍室友","en":"Roommates","ja":"ルームメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"等下要不要一起去食堂？","en":"等下要不要一起去食堂？","ja":"等下要不要一起去食堂？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我再看看吧","target":"我再看看吧","core":"再看看","targetSpeaker":"self","pinyin":"zài kàn kan","surface":"Let me think it over again.","content":{"zh":{"literal":"Let me think it over again.","intent":"不想去但又不好意思直接说不去，用含糊话术留面子和退路","relation":"","emotion":"犹豫、客气、委婉","confidence":0.8,"replies":[{"zh":"这次我就不去啦，你们先去。"}]}}},
{"id":"c049","sourceId":49,"origin":"p100#2","scene":{"zh":"小组","en":"Group work","ja":"グループ作業"},"relation":{"zh":"同组组员","en":"Teammates","ja":"チームメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"这个方案你觉得行不行？","en":"这个方案你觉得行不行？","ja":"这个方案你觉得行不行？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"还行吧","target":"还行吧","core":"还行吧","targetSpeaker":"self","pinyin":"hái xíng ba","surface":"It's okay, I guess.","content":{"zh":{"literal":"It's okay, I guess.","intent":"评价偏中性、不是特别满意，但不想直接否定对方，避免伤和气","relation":"","emotion":"勉强、平淡、有所保留","confidence":0.8,"replies":[{"zh":"有一些地方还可以再优化一下。"}]}}},
{"id":"c050","sourceId":50,"origin":"p100#3","scene":{"zh":"课堂","en":"Classroom","ja":"授業"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"等下借我抄一下笔记可以吗？","en":"等下借我抄一下笔记可以吗？","ja":"等下借我抄一下笔记可以吗？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我笔记写得比较乱","target":"我笔记写得比较乱","core":"笔记乱","targetSpeaker":"self","pinyin":"","surface":"My notes are a bit messy.","content":{"zh":{"literal":"My notes are a bit messy.","intent":"用笔记潦草作理由婉拒借阅，避免显得自私、伤对方脸面","relation":"","emotion":"委婉、歉疚、推脱","confidence":0.8,"replies":[{"zh":"不好意思，我习惯自己整理，不太方便外借。"}]}}},
{"id":"c051","sourceId":51,"origin":"p100#4","scene":{"zh":"校园","en":"Campus","ja":"キャンパス"},"relation":{"zh":"朋友","en":"Friends","ja":"友人"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"要不要多点一份菜？","en":"要不要多点一份菜？","ja":"要不要多点一份菜？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"不用啦，够吃了。","target":"不用啦，够吃了","core":"不用啦","targetSpeaker":"self","pinyin":"","surface":"No need, I've had enough.","content":{"zh":{"literal":"No need, I've had enough.","intent":"礼貌拒绝加菜，表达自己需求已满足，不需要额外","relation":"","emotion":"客气、满足、从容","confidence":0.8,"replies":[{"zh":"谢谢你，我饭量不大，这些刚好。"}]}}},
{"id":"c052","sourceId":52,"origin":"p100#5","scene":{"zh":"宿舍","en":"Dorm","ja":"寮"},"relation":{"zh":"同宿舍室友","en":"Roommates","ja":"ルームメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"能不能小声一点，我要睡觉了。","en":"能不能小声一点，我要睡觉了。","ja":"能不能小声一点，我要睡觉了。"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"啊，不好意思！","target":"啊，不好意思！","core":"不好意思","targetSpeaker":"self","pinyin":"","surface":"Ah, I'm sorry!","content":{"zh":{"literal":"Ah, I'm sorry!","intent":"被提醒后立刻道歉，意识到自己打扰了别人，急于挽回","relation":"","emotion":"抱歉、慌忙、愧疚","confidence":0.8,"replies":[{"zh":"抱歉抱歉，我马上安静。"}]}}},
{"id":"c053","sourceId":53,"origin":"p100#6","scene":{"zh":"社团","en":"Club","ja":"サークル"},"relation":{"zh":"求职者与面试官","en":"Candidate and interviewer","ja":"応募者と面接官"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"你还有什么想问我们的吗？","en":"你还有什么想问我们的吗？","ja":"你还有什么想问我们的吗？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"暂时没有了，谢谢学长学姐。","target":"暂时没有了，谢谢学长学姐","core":"暂时没有了","targetSpeaker":"self","pinyin":"","surface":"Nothing for now, thanks seniors.","content":{"zh":{"literal":"Nothing for now, thanks seniors.","intent":"礼貌地为提问环节收尾，表达没有别的问题并致谢","relation":"","emotion":"礼貌、正式、感激","confidence":0.8,"replies":[{"zh":"我没有别的问题啦，辛苦你们。"}]}}},
{"id":"c054","sourceId":54,"origin":"p100#7","scene":{"zh":"校园","en":"Campus","ja":"キャンパス"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"顺路帮我拿个快递可以吗？","en":"顺路帮我拿个快递可以吗？","ja":"顺路帮我拿个快递可以吗？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我等下要去教学楼，不太顺路。","target":"不太顺路","core":"不太顺路","targetSpeaker":"self","pinyin":"","surface":"(It's) not really on the way.","content":{"zh":{"literal":"(It's) not really on the way.","intent":"给客观路线理由婉拒帮忙，避免让对方觉得是不愿意帮","relation":"","emotion":"客观、轻微回避、顾着体面","confidence":0.8,"replies":[{"zh":"不好意思，路线不一样，帮不到你。"}]}}},
{"id":"c055","sourceId":55,"origin":"p100#8","scene":{"zh":"自习","en":"Study room","ja":"自習"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"这个题你会吗，教教我？","en":"这个题你会吗，教教我？","ja":"这个题你会吗，教教我？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我也不太确定，怕讲错。","target":"我也不太确定，怕讲错","core":"怕讲错","targetSpeaker":"self","pinyin":"","surface":"I'm not sure either; afraid to mislead.","content":{"zh":{"literal":"I'm not sure either; afraid to mislead.","intent":"以自己没有把握为由婉拒讲解，避免讲错误导对方","relation":"","emotion":"不自信、谨慎、推辞","confidence":0.8,"replies":[{"zh":"我还没弄懂这道题，你问问其他人吧。"}]}}},
{"id":"c056","sourceId":56,"origin":"p100#9","scene":{"zh":"朋友","en":"Friends","ja":"友人"},"relation":{"zh":"朋友","en":"Friends","ja":"友人"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"再来一杯奶茶？","en":"再来一杯奶茶？","ja":"再来一杯奶茶？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"不了不了，我喝不下了。","target":"不了不了，我喝不下了","core":"不了不了","targetSpeaker":"self","pinyin":"","surface":"No no, I can't drink any more.","content":{"zh":{"literal":"No no, I can't drink any more.","intent":"熟人之间轻松口语化的拒绝，听着不伤人","relation":"","emotion":"轻松、玩笑、饱足","confidence":0.8,"replies":[{"zh":"谢谢，我今天不想再喝啦。"}]}}},
{"id":"c057","sourceId":57,"origin":"p100#10","scene":{"zh":"线上","en":"Online chat","ja":"オンライン"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"这次活动你要不要报名？","en":"这次活动你要不要报名？","ja":"这次活动你要不要报名？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我再考虑考虑。","target":"我再考虑考虑","core":"考虑考虑","targetSpeaker":"self","pinyin":"","surface":"Let me consider it a bit more.","content":{"zh":{"literal":"Let me consider it a bit more.","intent":"不直接答应也不拒绝，给自己留思考时间，是客气的缓冲","relation":"","emotion":"谨慎、保留、试探","confidence":0.8,"replies":[{"zh":"我暂时还决定不了，晚点告诉你。"}]}}},
{"id":"c058","sourceId":58,"origin":"p100#11","scene":{"zh":"宿舍","en":"Dorm","ja":"寮"},"relation":{"zh":"同宿舍室友","en":"Roommates","ja":"ルームメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"能不能借你的充电器用一下？","en":"能不能借你的充电器用一下？","ja":"能不能借你的充电器用一下？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"等我用完给你哈。","target":"等我用完给你哈","core":"用完给你","targetSpeaker":"self","pinyin":"","surface":"Wait until I've used it up first.","content":{"zh":{"literal":"Wait until I've used it up first.","intent":"答应借出但说明自己正在用，先延后交付","relation":"","emotion":"爽快、配合、略抱歉","confidence":0.8,"replies":[{"zh":"我现在在用，等下给你。"}]}}},
{"id":"c059","sourceId":59,"origin":"p100#12","scene":{"zh":"小组","en":"Group work","ja":"グループ作業"},"relation":{"zh":"同组组员","en":"Teammates","ja":"チームメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"我们明天晚上八点集合行不行？","en":"我们明天晚上八点集合行不行？","ja":"我们明天晚上八点集合行不行？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我明天晚上有事哎。","target":"我明天晚上有事哎","core":"明晚有事","targetSpeaker":"self","pinyin":"","surface":"I have something tomorrow evening.","content":{"zh":{"literal":"I have something tomorrow evening.","intent":"说明时间冲突，委婉请对方调整时间","relation":"","emotion":"婉转、善意、略带歉意","confidence":0.8,"replies":[{"zh":"这个时间我安排不开，我们换个时间？"}]}}},
{"id":"c060","sourceId":60,"origin":"p100#13","scene":{"zh":"校园","en":"Campus","ja":"キャンパス"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"要不要一起走？","en":"要不要一起走？","ja":"要不要一起走？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我要绕去超市一趟。","target":"我要绕去超市一趟","core":"绕去超市","targetSpeaker":"self","pinyin":"","surface":"I need to detour to the supermarket.","content":{"zh":{"literal":"I need to detour to the supermarket.","intent":"说明路线不同，委婉谢绝同行","relation":"","emotion":"平淡、自然、留余地","confidence":0.8,"replies":[{"zh":"我要去别的地方，咱们先走散啦。"}]}}},
{"id":"c061","sourceId":61,"origin":"p100#14","scene":{"zh":"校园","en":"Campus","ja":"キャンパス"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":null,"contextSpeaker":null,"zh":"这个地方我有点没看懂","target":"我有点没看懂","core":"没看懂","targetSpeaker":"self","pinyin":"","surface":"I didn't quite understand this part.","content":{"zh":{"literal":"I didn't quite understand this part.","intent":"礼貌表达自己存在困惑，请求对方讲解","relation":"","emotion":"困惑、虚心、求助","confidence":0.8,"replies":[{"zh":"这里我不太明白，能不能麻烦你讲一下？"}]}}},
{"id":"c062","sourceId":62,"origin":"p100#15","scene":{"zh":"宿舍","en":"Dorm","ja":"寮"},"relation":{"zh":"同宿舍室友","en":"Roommates","ja":"ルームメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"我新买的零食，你尝尝？","en":"我新买的零食，你尝尝？","ja":"我新买的零食，你尝尝？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"那我就不客气啦！","target":"那我就不客气啦","core":"不客气啦","targetSpeaker":"self","pinyin":"","surface":"Then I won't stand on ceremony.","content":{"zh":{"literal":"Then I won't stand on ceremony.","intent":"爽快接受馈赠，语言透着亲近与熟络","relation":"","emotion":"开心、亲近、随意","confidence":0.8,"replies":[{"zh":"好呀，谢谢你！"}]}}},
{"id":"c063","sourceId":63,"origin":"p100#16","scene":{"zh":"自习","en":"Study room","ja":"自習"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"能不能帮我占一个位置？","en":"能不能帮我占一个位置？","ja":"能不能帮我占一个位置？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"这边好像不让占座。","target":"这边好像不让占座","core":"不让占座","targetSpeaker":"self","pinyin":"","surface":"It seems seating isn't allowed to be saved here.","content":{"zh":{"literal":"It seems seating isn't allowed to be saved here.","intent":"用规则作理由婉拒帮忙占座，客观不伤人","relation":"","emotion":"客观、无奈、委婉","confidence":0.8,"replies":[{"zh":"不好意思，自习室规定不能占座。"}]}}},
{"id":"c064","sourceId":64,"origin":"p100#17","scene":{"zh":"小组","en":"Group work","ja":"グループ作業"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"要不要和我们组队参赛？","en":"要不要和我们组队参赛？","ja":"要不要和我们组队参赛？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我水平不太够，怕拖后腿。","target":"我水平不太够，怕拖后腿","core":"水平不够","targetSpeaker":"self","pinyin":"","surface":"I'm not good enough, afraid to hold you back.","content":{"zh":{"literal":"I'm not good enough, afraid to hold you back.","intent":"以自谦为由婉拒组队，避免直接拒绝伤人","relation":"","emotion":"谦虚、没把握、回避责任","confidence":0.8,"replies":[{"zh":"谢谢邀请，我这次就不参加啦。"}]}}},
{"id":"c065","sourceId":65,"origin":"p100#18","scene":{"zh":"课堂","en":"Classroom","ja":"授業"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"老师刚才布置的作业是什么？","en":"老师刚才布置的作业是什么？","ja":"老师刚才布置的作业是什么？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我没听清，你问问别人？","target":"我没听清，你问问别人？","core":"没听清","targetSpeaker":"self","pinyin":"","surface":"I didn't catch it; why not ask someone else?","content":{"zh":{"literal":"I didn't catch it; why not ask someone else?","intent":"如实说明自己没听到、给不了信息，顺手指条路","relation":"","emotion":"平静、如实、略带推脱","confidence":0.8,"replies":[{"zh":"刚刚我走神了，不清楚作业内容。"}]}}},
{"id":"c066","sourceId":66,"origin":"p100#19","scene":{"zh":"宿舍","en":"Dorm","ja":"寮"},"relation":{"zh":"同宿舍室友","en":"Roommates","ja":"ルームメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"等下要不要一起跑步？","en":"等下要不要一起跑步？","ja":"等下要不要一起跑步？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"今天有点累，不想动了。","target":"今天有点累，不想动了","core":"有点累","targetSpeaker":"self","pinyin":"","surface":"A bit tired today; don't feel like moving.","content":{"zh":{"literal":"A bit tired today; don't feel like moving.","intent":"说明自身状态，婉拒运动邀约","relation":"","emotion":"疲惫、慵懒、婉转","confidence":0.8,"replies":[{"zh":"我今天状态不好，下次再一起吧。"}]}}},
{"id":"c067","sourceId":67,"origin":"p100#20","scene":{"zh":"校园","en":"Campus","ja":"キャンパス"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"能不能帮我顺便打印一份？","en":"能不能帮我顺便打印一份？","ja":"能不能帮我顺便打印一份？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我打的东西比较多，怕弄混。","target":"怕弄混","core":"怕弄混","targetSpeaker":"self","pinyin":"","surface":"Afraid they'd get mixed up.","content":{"zh":{"literal":"Afraid they'd get mixed up.","intent":"以怕混淆为由婉拒代打印，给出合理顾虑","relation":"","emotion":"委婉、顾虑、顾体面","confidence":0.8,"replies":[{"zh":"不太方便，你自己过来打会更好。"}]}}},
{"id":"c068","sourceId":68,"origin":"p100#21","scene":{"zh":"课堂","en":"Classroom","ja":"授業"},"relation":{"zh":"班干部与同学","en":"Class rep and classmate","ja":"学級委員とクラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"谁愿意主动承担这个任务？","en":"谁愿意主动承担这个任务？","ja":"谁愿意主动承担这个任务？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我可以试试。","target":"我可以试试","core":"试试","targetSpeaker":"self","pinyin":"","surface":"I can give it a try.","content":{"zh":{"literal":"I can give it a try.","intent":"主动承接任务但语气谦虚、不打包票","relation":"","emotion":"主动、谦虚、谨慎","confidence":0.8,"replies":[{"zh":"这个任务我愿意来做。"}]}}},
{"id":"c069","sourceId":69,"origin":"p100#22","scene":{"zh":"宿舍","en":"Dorm","ja":"寮"},"relation":{"zh":"同宿舍室友","en":"Roommates","ja":"ルームメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"你这个耳机音质好棒！","en":"你这个耳机音质好棒！","ja":"你这个耳机音质好棒！"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"还好啦，一般般。","target":"还好啦，一般般","core":"一般般","targetSpeaker":"self","pinyin":"","surface":"It's fine, just so-so.","content":{"zh":{"literal":"It's fine, just so-so.","intent":"收到夸奖后谦虚压低自己，是中式客套","relation":"","emotion":"谦虚、害羞、礼貌","confidence":0.8,"replies":[{"zh":"谢谢你喜欢，我觉得还不错。"}]}}},
{"id":"c070","sourceId":70,"origin":"p100#23","scene":{"zh":"小组","en":"Group work","ja":"グループ作業"},"relation":{"zh":"同组组员","en":"Teammates","ja":"チームメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"这个部分你来负责好不好？","en":"这个部分你来负责好不好？","ja":"这个部分你来负责好不好？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我这块不太熟悉。","target":"我这块不太熟悉","core":"不太熟悉","targetSpeaker":"self","pinyin":"","surface":"I'm not that familiar with this part.","content":{"zh":{"literal":"I'm not that familiar with this part.","intent":"以能力短板为由委婉推脱被分配的任务","relation":"","emotion":"为难、委婉、回避","confidence":0.8,"replies":[{"zh":"这个方向我不太擅长，换个人会不会更好？"}]}}},
{"id":"c071","sourceId":71,"origin":"p100#24","scene":{"zh":"校园","en":"Campus","ja":"キャンパス"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"麻烦让一下，谢谢。","en":"麻烦让一下，谢谢。","ja":"麻烦让一下，谢谢。"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"哦哦，不好意思。","target":"哦哦，不好意思","core":"不好意思","targetSpeaker":"self","pinyin":"","surface":"Oh, I'm sorry.","content":{"zh":{"literal":"Oh, I'm sorry.","intent":"意识到挡路后立刻道歉并避让","relation":"","emotion":"抱歉、慌忙、礼貌","confidence":0.8,"replies":[{"zh":"抱歉，我没注意。"}]}}},
{"id":"c072","sourceId":72,"origin":"p100#25","scene":{"zh":"自习","en":"Study room","ja":"自習"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"明天早上七点去自习吗？","en":"明天早上七点去自习吗？","ja":"明天早上七点去自习吗？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"太早了，我起不来。","target":"太早了，我起不来","core":"太早了","targetSpeaker":"self","pinyin":"","surface":"Too early; I won't be able to get up.","content":{"zh":{"literal":"Too early; I won't be able to get up.","intent":"直白而温和地拒绝早起的邀约","relation":"","emotion":"直率、轻松、带点撒娇","confidence":0.8,"replies":[{"zh":"七点对我来说有点困难，我们晚点？"}]}}},
{"id":"c073","sourceId":73,"origin":"p100#26","scene":{"zh":"校园","en":"Campus","ja":"キャンパス"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"能不能借我一把伞？","en":"能不能借我一把伞？","ja":"能不能借我一把伞？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我等下也要用。","target":"我等下也要用","core":"也要用","targetSpeaker":"self","pinyin":"","surface":"I'll need it myself in a moment.","content":{"zh":{"literal":"I'll need it myself in a moment.","intent":"说明自己也有使用需求，实在无法出借","relation":"","emotion":"客观、抱歉、委婉","confidence":0.8,"replies":[{"zh":"抱歉，我待会儿出门需要。"}]}}},
{"id":"c074","sourceId":74,"origin":"p100#27","scene":{"zh":"校园","en":"Campus","ja":"キャンパス"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"搞定了，给你。","en":"搞定了，给你。","ja":"搞定了，给你。"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"太感谢你了！","target":"太感谢你了","core":"太感谢","targetSpeaker":"self","pinyin":"","surface":"Thank you so much!","content":{"zh":{"literal":"Thank you so much!","intent":"对别人的帮助表达强烈谢意","relation":"","emotion":"感激、真诚、热情","confidence":0.8,"replies":[{"zh":"辛苦你啦，真的帮大忙了。"}]}}},
{"id":"c075","sourceId":75,"origin":"p100#28","scene":{"zh":"宿舍","en":"Dorm","ja":"寮"},"relation":{"zh":"同宿舍室友","en":"Roommates","ja":"ルームメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"周末一起出去玩吗？","en":"周末一起出去玩吗？","ja":"周末一起出去玩吗？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"周末我要赶作业。","target":"周末我要赶作业","core":"赶作业","targetSpeaker":"self","pinyin":"","surface":"I need to catch up on homework this weekend.","content":{"zh":{"literal":"I need to catch up on homework this weekend.","intent":"以学业任务为由婉拒外出邀约","relation":"","emotion":"无奈、歉意、解释","confidence":0.8,"replies":[{"zh":"周末作业比较多，这次去不了。"}]}}},
{"id":"c076","sourceId":76,"origin":"p100#29","scene":{"zh":"课堂","en":"Classroom","ja":"授業"},"relation":{"zh":"师生","en":"Teacher and student","ja":"先生と学生"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"这个问题有没有同学愿意回答？","en":"这个问题有没有同学愿意回答？","ja":"这个问题有没有同学愿意回答？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"老师，我有想法。","target":"我有想法","core":"我有想法","targetSpeaker":"self","pinyin":"","surface":"I have an idea.","content":{"zh":{"literal":"I have an idea.","intent":"主动举手示意要发言，表达有想法","relation":"","emotion":"积极、自信、期盼","confidence":0.8,"replies":[{"zh":"老师，我想说一说我的看法。"}]}}},
{"id":"c077","sourceId":77,"origin":"p100#30","scene":{"zh":"社团","en":"Club","ja":"サークル"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"要不要加入我们社团？","en":"要不要加入我们社团？","ja":"要不要加入我们社团？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我先了解一下看看。","target":"我先了解一下看看","core":"了解一下","targetSpeaker":"self","pinyin":"","surface":"Let me learn a bit more first.","content":{"zh":{"literal":"Let me learn a bit more first.","intent":"不立刻答应，先观望，客气地不把话说死","relation":"","emotion":"谨慎、保留、观察","confidence":0.8,"replies":[{"zh":"我先听听介绍，之后再决定。"}]}}},
{"id":"c078","sourceId":78,"origin":"p100#31","scene":{"zh":"宿舍","en":"Dorm","ja":"寮"},"relation":{"zh":"同宿舍室友","en":"Roommates","ja":"ルームメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"要不要一起拼单？","en":"要不要一起拼单？","ja":"要不要一起拼单？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我已经点好了。","target":"我已经点好了","core":"点好了","targetSpeaker":"self","pinyin":"","surface":"I've already ordered.","content":{"zh":{"literal":"I've already ordered.","intent":"客观说明已经下单，婉拒拼单","relation":"","emotion":"平淡、歉然、礼貌","confidence":0.8,"replies":[{"zh":"谢谢你，我刚刚下单了。"}]}}},
{"id":"c079","sourceId":79,"origin":"p100#32","scene":{"zh":"小组","en":"Group work","ja":"グループ作業"},"relation":{"zh":"同组组员","en":"Teammates","ja":"チームメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"你觉得这个想法怎么样？","en":"你觉得这个想法怎么样？","ja":"你觉得这个想法怎么样？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"有道理，但是还有一点小问题。","target":"有道理，但是还有一点小问题","core":"有道理但","targetSpeaker":"self","pinyin":"","surface":"Makes sense, but there's a small issue.","content":{"zh":{"literal":"Makes sense, but there's a small issue.","intent":"先肯定对方再委婉提不同意见，避免得罪人","relation":"","emotion":"客气、审慎、委婉","confidence":0.8,"replies":[{"zh":"这个思路不错，不过有一处可以调整。"}]}}},
{"id":"c080","sourceId":80,"origin":"p100#33","scene":{"zh":"自习","en":"Study room","ja":"自習"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"手机能不能调小声一点？","en":"手机能不能调小声一点？","ja":"手机能不能调小声一点？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"啊，抱歉抱歉！","target":"啊，抱歉抱歉","core":"抱歉","targetSpeaker":"self","pinyin":"","surface":"Ah, sorry, sorry!","content":{"zh":{"literal":"Ah, sorry, sorry!","intent":"连续道歉表达歉意，适合打扰到别人的场景","relation":"","emotion":"愧疚、慌忙、歉意","confidence":0.8,"replies":[{"zh":"不好意思，我马上静音。"}]}}},
{"id":"c081","sourceId":81,"origin":"p100#34","scene":{"zh":"朋友","en":"Friends","ja":"友人"},"relation":{"zh":"朋友","en":"Friends","ja":"友人"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"晚上去吃火锅吗？","en":"晚上去吃火锅吗？","ja":"晚上去吃火锅吗？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"火锅我最近不太想吃。","target":"我最近不太想吃","core":"不太想吃","targetSpeaker":"self","pinyin":"","surface":"I don't really feel like it lately.","content":{"zh":{"literal":"I don't really feel like it lately.","intent":"以口味偏好温和拒绝邀约，语气不勉强","relation":"","emotion":"温和、任性、客气","confidence":0.8,"replies":[{"zh":"谢谢，我暂时不想吃火锅。"}]}}},
{"id":"c082","sourceId":82,"origin":"p100#35","scene":{"zh":"校园","en":"Campus","ja":"キャンパス"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"能不能借你的电脑用十分钟？","en":"能不能借你的电脑用十分钟？","ja":"能不能借你的电脑用十分钟？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我现在正在写东西，离不开。","target":"离不开","core":"离不开","targetSpeaker":"self","pinyin":"","surface":"(I) can't leave it.","content":{"zh":{"literal":"(I) can't leave it.","intent":"说明正用着、离不开设备，婉拒出借","relation":"","emotion":"客观、无奈、委婉","confidence":0.8,"replies":[{"zh":"我正在赶文档，暂时借不了。"}]}}},
{"id":"c083","sourceId":83,"origin":"p100#36","scene":{"zh":"线上","en":"Online chat","ja":"オンライン"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"别忘了明天交作业！","en":"别忘了明天交作业！","ja":"别忘了明天交作业！"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"收到收到，谢谢你提醒！","target":"收到收到，谢谢你提醒","core":"收到收到","targetSpeaker":"self","pinyin":"","surface":"Got it, thanks for the reminder!","content":{"zh":{"literal":"Got it, thanks for the reminder!","intent":"确认收到提醒并致谢","relation":"","emotion":"认真、感激、配合","confidence":0.8,"replies":[{"zh":"记住啦，多亏你告诉我。"}]}}},
{"id":"c084","sourceId":84,"origin":"p100#37","scene":{"zh":"宿舍","en":"Dorm","ja":"寮"},"relation":{"zh":"同宿舍室友","en":"Roommates","ja":"ルームメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"我放歌会不会吵到你？","en":"我放歌会不会吵到你？","ja":"我放歌会不会吵到你？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"还好，声音不大。","target":"还好，声音不大","core":"声音不大","targetSpeaker":"self","pinyin":"","surface":"It's fine, not loud.","content":{"zh":{"literal":"It's fine, not loud.","intent":"安抚对方，表示没被打扰、不用担心","relation":"","emotion":"随和、宽容、体贴","confidence":0.8,"replies":[{"zh":"没事，我不受影响。"}]}}},
{"id":"c085","sourceId":85,"origin":"p100#38","scene":{"zh":"校园","en":"Campus","ja":"キャンパス"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"下午去打球吗？","en":"下午去打球吗？","ja":"下午去打球吗？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我下午有课。","target":"我下午有课","core":"有课","targetSpeaker":"self","pinyin":"","surface":"I have class this afternoon.","content":{"zh":{"literal":"I have class this afternoon.","intent":"以课程安排作客观理由婉拒邀约","relation":"","emotion":"客观、歉意、平淡","confidence":0.8,"replies":[{"zh":"下午满课，去不了球场。"}]}}},
{"id":"c086","sourceId":86,"origin":"p100#39","scene":{"zh":"校园","en":"Campus","ja":"キャンパス"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":null,"contextSpeaker":null,"zh":"能不能麻烦你帮我看一眼？","target":"能不能麻烦你帮我看一眼","core":"麻烦你","targetSpeaker":"self","pinyin":"","surface":"Could I trouble you to take a look for me?","content":{"zh":{"literal":"Could I trouble you to take a look for me?","intent":"客气地请求对方帮忙检查","relation":"","emotion":"客气、小心、求助","confidence":0.8,"replies":[{"zh":"可以帮我看一下这个吗？"}]}}},
{"id":"c087","sourceId":87,"origin":"p100#40","scene":{"zh":"消费","en":"Shopping","ja":"買い物"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"要不要一起拼单减钱？","en":"要不要一起拼单减钱？","ja":"要不要一起拼单减钱？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我今天不想喝甜的。","target":"我今天不想喝甜的","core":"不想喝甜的","targetSpeaker":"self","pinyin":"","surface":"I don't want anything sweet today.","content":{"zh":{"literal":"I don't want anything sweet today.","intent":"以个人喜好婉拒拼单","relation":"","emotion":"随意、礼貌、温和","confidence":0.8,"replies":[{"zh":"谢谢，今天不想喝奶茶。"}]}}},
{"id":"c088","sourceId":88,"origin":"p100#41","scene":{"zh":"小组","en":"Group work","ja":"グループ作業"},"relation":{"zh":"同组组员","en":"Teammates","ja":"チームメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"我们能不能延后一天交？","en":"我们能不能延后一天交？","ja":"我们能不能延后一天交？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我这边应该赶得及。","target":"我这边应该赶得及","core":"赶得及","targetSpeaker":"self","pinyin":"","surface":"I should make it on my end.","content":{"zh":{"literal":"I should make it on my end.","intent":"表达自己进度没问题，不支持延后交稿","relation":"","emotion":"自信、务实、委婉","confidence":0.8,"replies":[{"zh":"我可以按时完成，不用延后。"}]}}},
{"id":"c089","sourceId":89,"origin":"p100#42","scene":{"zh":"宿舍","en":"Dorm","ja":"寮"},"relation":{"zh":"同宿舍室友","en":"Roommates","ja":"ルームメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"你要不要尝尝我带的家乡特产？","en":"你要不要尝尝我带的家乡特产？","ja":"你要不要尝尝我带的家乡特产？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"哇，那太好了！","target":"哇，那太好了","core":"太好了","targetSpeaker":"self","pinyin":"","surface":"Wow, that's great!","content":{"zh":{"literal":"Wow, that's great!","intent":"开心接受别人分享的食物，积极回应","relation":"","emotion":"开心、惊喜、热情","confidence":0.8,"replies":[{"zh":"好呀，谢谢你！"}]}}},
{"id":"c090","sourceId":90,"origin":"p100#43","scene":{"zh":"自习","en":"Study room","ja":"自習"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"等下要不要一起去吃饭？","en":"等下要不要一起去吃饭？","ja":"等下要不要一起去吃饭？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我想再学一会儿。","target":"我想再学一会儿","core":"再学一会儿","targetSpeaker":"self","pinyin":"","surface":"I want to study a bit longer.","content":{"zh":{"literal":"I want to study a bit longer.","intent":"说明自己的计划，婉拒立刻去吃饭","relation":"","emotion":"专注、平静、坚定","confidence":0.8,"replies":[{"zh":"我打算再多学一段时间。"}]}}},
{"id":"c091","sourceId":91,"origin":"p100#44","scene":{"zh":"校园","en":"Campus","ja":"キャンパス"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"能不能借我一支笔？","en":"能不能借我一支笔？","ja":"能不能借我一支笔？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"拿去用吧。","target":"拿去用吧","core":"拿去用吧","targetSpeaker":"self","pinyin":"","surface":"Take it and use it.","content":{"zh":{"literal":"Take it and use it.","intent":"爽快答应出借物品","relation":"","emotion":"随和、大方、爽快","confidence":0.8,"replies":[{"zh":"给你，用完还给我就行。"}]}}},
{"id":"c092","sourceId":92,"origin":"p100#45","scene":{"zh":"校园","en":"Campus","ja":"キャンパス"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"活动拍照你愿意上镜吗？","en":"活动拍照你愿意上镜吗？","ja":"活动拍照你愿意上镜吗？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我不太喜欢拍照。","target":"我不太喜欢拍照","core":"不喜欢拍照","targetSpeaker":"self","pinyin":"","surface":"I'm not really into taking photos.","content":{"zh":{"literal":"I'm not really into taking photos.","intent":"以个人偏好为由婉拒入镜","relation":"","emotion":"委婉、退缩、含蓄","confidence":0.8,"replies":[{"zh":"不好意思，我不太想拍。"}]}}},
{"id":"c093","sourceId":93,"origin":"p100#46","scene":{"zh":"课堂","en":"Classroom","ja":"授業"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"等下要不要一起去图书馆？","en":"等下要不要一起去图书馆？","ja":"等下要不要一起去图书馆？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我先回宿舍放个东西。","target":"我先回宿舍放个东西","core":"放个东西","targetSpeaker":"self","pinyin":"","surface":"Let me put something back at the dorm first.","content":{"zh":{"literal":"Let me put something back at the dorm first.","intent":"说明现有安排，不一定是拒绝，可能随后汇合","relation":"","emotion":"自然、说明、留余地","confidence":0.8,"replies":[{"zh":"我先回宿舍一趟，之后再说。"}]}}},
{"id":"c094","sourceId":94,"origin":"p100#47","scene":{"zh":"校园","en":"Campus","ja":"キャンパス"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"你这次作业做得好棒！","en":"你这次作业做得好棒！","ja":"你这次作业做得好棒！"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"运气好而已。","target":"运气好而已","core":"运气好","targetSpeaker":"self","pinyin":"","surface":"Just got lucky.","content":{"zh":{"literal":"Just got lucky.","intent":"典型中国式谦虚，收到夸赞时降低自己","relation":"","emotion":"谦虚、低调、客气","confidence":0.8,"replies":[{"zh":"谢谢你，我也是慢慢改出来的。"}]}}},
{"id":"c095","sourceId":95,"origin":"p100#48","scene":{"zh":"小组","en":"Group work","ja":"グループ作業"},"relation":{"zh":"同组组员","en":"Teammates","ja":"チームメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"这个任务比较难，你看行吗？","en":"这个任务比较难，你看行吗？","ja":"这个任务比较难，你看行吗？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我尽力试试。","target":"我尽力试试","core":"尽力试试","targetSpeaker":"self","pinyin":"","surface":"I'll try my best.","content":{"zh":{"literal":"I'll try my best.","intent":"愿意接受任务，但不保证一定做好","relation":"","emotion":"积极、谨慎、尽职","confidence":0.8,"replies":[{"zh":"我会努力做好这个部分。"}]}}},
{"id":"c096","sourceId":96,"origin":"p100#49","scene":{"zh":"校园","en":"Campus","ja":"キャンパス"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"要不要和我共一把伞？","en":"要不要和我共一把伞？","ja":"要不要和我共一把伞？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"谢谢你，我伞就在包里。","target":"谢谢你，我伞就在包里","core":"伞在包里","targetSpeaker":"self","pinyin":"","surface":"Thanks, my umbrella is right in my bag.","content":{"zh":{"literal":"Thanks, my umbrella is right in my bag.","intent":"感谢对方好意，同时说明自己不需要","relation":"","emotion":"感激、礼貌、从容","confidence":0.8,"replies":[{"zh":"感谢啦，我自己带伞了。"}]}}},
{"id":"c097","sourceId":97,"origin":"p100#50","scene":{"zh":"线上","en":"Online chat","ja":"オンライン"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"那我们今天先聊到这里","en":"那我们今天先聊到这里","ja":"那我们今天先聊到这里"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"好，那回头再说。","target":"回头再说","core":"回头再说","targetSpeaker":"self","pinyin":"","surface":"Let's talk about it later.","content":{"zh":{"literal":"Let's talk about it later.","intent":"结束当前话题，表示以后有空再沟通","relation":"","emotion":"随意、收尾、无害","confidence":0.8,"replies":[{"zh":"好，我们之后再联系。"}]}}},
{"id":"c098","sourceId":98,"origin":"p100#51","scene":{"zh":"宿舍","en":"Dorm","ja":"寮"},"relation":{"zh":"同宿舍室友","en":"Roommates","ja":"ルームメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"能不能帮我带一份早饭？","en":"能不能帮我带一份早饭？","ja":"能不能帮我带一份早饭？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我出门时间不确定。","target":"我出门时间不确定","core":"时间不确定","targetSpeaker":"self","pinyin":"","surface":"My departure time is uncertain.","content":{"zh":{"literal":"My departure time is uncertain.","intent":"以时间不确定为由婉拒帮带早饭","relation":"","emotion":"委婉、歉意、客观","confidence":0.8,"replies":[{"zh":"我出门时间不好说，怕耽误你。"}]}}},
{"id":"c099","sourceId":99,"origin":"p100#52","scene":{"zh":"小组","en":"Group work","ja":"グループ作業"},"relation":{"zh":"同组组员","en":"Teammates","ja":"チームメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"等下汇报你来主讲可以吗？","en":"等下汇报你来主讲可以吗？","ja":"等下汇报你来主讲可以吗？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我有点紧张，不太擅长上台。","target":"我有点紧张，不太擅长上台","core":"不擅长上台","targetSpeaker":"self","pinyin":"","surface":"I get nervous; I'm not good being on stage.","content":{"zh":{"literal":"I get nervous; I'm not good being on stage.","intent":"以容易紧张为由推辞上台汇报","relation":"","emotion":"紧张、怯场、推辞","confidence":0.8,"replies":[{"zh":"我不太擅长当众发言，换别人好不好？"}]}}},
{"id":"c100","sourceId":100,"origin":"p100#53","scene":{"zh":"自习","en":"Study room","ja":"自習"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"这道题你是怎么想的？","en":"这道题你是怎么想的？","ja":"这道题你是怎么想的？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我思路不一定对，仅供参考。","target":"仅供参考","core":"仅供参考","targetSpeaker":"self","pinyin":"","surface":"Just for reference.","content":{"zh":{"literal":"Just for reference.","intent":"提前降低预期，说明自己的想法不一定对","relation":"","emotion":"谦逊、谨慎、留余地","confidence":0.8,"replies":[{"zh":"这只是我的想法，你可以再看看。"}]}}},
{"id":"c101","sourceId":101,"origin":"p100#54","scene":{"zh":"朋友","en":"Friends","ja":"友人"},"relation":{"zh":"朋友","en":"Friends","ja":"友人"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"周末一起去看新上映的电影吗？","en":"周末一起去看新上映的电影吗？","ja":"周末一起去看新上映的电影吗？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我对这个题材不太感兴趣。","target":"我对这个题材不太感兴趣","core":"不感兴趣","targetSpeaker":"self","pinyin":"","surface":"I'm not really interested in this genre.","content":{"zh":{"literal":"I'm not really interested in this genre.","intent":"以喜好温和拒绝观影邀约","relation":"","emotion":"平和、含蓄、礼貌","confidence":0.8,"replies":[{"zh":"谢谢，这个类型我不太想看。"}]}}},
{"id":"c102","sourceId":102,"origin":"p100#55","scene":{"zh":"校园","en":"Campus","ja":"キャンパス"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"充电宝借我一下？","en":"充电宝借我一下？","ja":"充电宝借我一下？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我自己也快没电了。","target":"我自己也快没电了","core":"快没电了","targetSpeaker":"self","pinyin":"","surface":"I'm almost out of battery myself.","content":{"zh":{"literal":"I'm almost out of battery myself.","intent":"说明自身电量也不足，实在没法出借","relation":"","emotion":"客观、抱歉、无奈","confidence":0.8,"replies":[{"zh":"抱歉，我电量也不多了。"}]}}},
{"id":"c103","sourceId":103,"origin":"p100#56","scene":{"zh":"线上","en":"Online chat","ja":"オンライン"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"记得把文件发我","en":"记得把文件发我","ja":"记得把文件发我"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"收到，晚点发给你。","target":"收到，晚点发给你","core":"晚点发你","targetSpeaker":"self","pinyin":"","surface":"Got it, I'll send it to you later.","content":{"zh":{"literal":"Got it, I'll send it to you later.","intent":"确认收到要求，告知延后交付","relation":"","emotion":"配合、应允、致歉","confidence":0.8,"replies":[{"zh":"好的，我稍后发给你。"}]}}},
{"id":"c104","sourceId":104,"origin":"p100#57","scene":{"zh":"宿舍","en":"Dorm","ja":"寮"},"relation":{"zh":"同宿舍室友","en":"Roommates","ja":"ルームメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"要不要一起点夜宵？","en":"要不要一起点夜宵？","ja":"要不要一起点夜宵？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我打算早点睡觉，不吃了。","target":"我打算早点睡觉，不吃了","core":"早点睡觉","targetSpeaker":"self","pinyin":"","surface":"I plan to sleep early; I won't eat.","content":{"zh":{"literal":"I plan to sleep early; I won't eat.","intent":"以早睡计划为由婉拒夜宵邀约","relation":"","emotion":"平静、克制、婉转","confidence":0.8,"replies":[{"zh":"我准备休息，不吃夜宵啦。"}]}}},
{"id":"c105","sourceId":105,"origin":"p100#58","scene":{"zh":"课堂","en":"Classroom","ja":"授業"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"你同意这个看法吗？","en":"你同意这个看法吗？","ja":"你同意这个看法吗？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我保留一点不同意见。","target":"我保留一点不同意见","core":"保留意见","targetSpeaker":"self","pinyin":"","surface":"I have a slight difference of opinion.","content":{"zh":{"literal":"I have a slight difference of opinion.","intent":"较正式、委婉地表达不认同，避免冲突","relation":"","emotion":"审慎、克制、礼貌","confidence":0.8,"replies":[{"zh":"我有一点不一样的想法。"}]}}},
{"id":"c106","sourceId":106,"origin":"p100#59","scene":{"zh":"校园","en":"Campus","ja":"キャンパス"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"能不能帮我填一下问卷？","en":"能不能帮我填一下问卷？","ja":"能不能帮我填一下问卷？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"等我忙完这一阵哈。","target":"等我忙完这一阵哈","core":"忙完这一阵","targetSpeaker":"self","pinyin":"","surface":"Wait till I get past this busy stretch.","content":{"zh":{"literal":"Wait till I get past this busy stretch.","intent":"不是拒绝而是延后处理，语气客气","relation":"","emotion":"客气、歉意、有承诺","confidence":0.8,"replies":[{"zh":"我现在有点忙，之后帮你填。"}]}}},
{"id":"c107","sourceId":107,"origin":"p100#60","scene":{"zh":"校园","en":"Campus","ja":"キャンパス"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"你打得好厉害！","en":"你打得好厉害！","ja":"你打得好厉害！"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"还好，随便玩玩。","target":"还好，随便玩玩","core":"随便玩玩","targetSpeaker":"self","pinyin":"","surface":"It's fine, just playing around.","content":{"zh":{"literal":"It's fine, just playing around.","intent":"收到夸奖后的谦虚回复","relation":"","emotion":"谦虚、随意、低调","confidence":0.8,"replies":[{"zh":"没有啦，就是随便打打。"}]}}},
{"id":"c108","sourceId":108,"origin":"p100#61","scene":{"zh":"小组","en":"Group work","ja":"グループ作業"},"relation":{"zh":"同组组员","en":"Teammates","ja":"チームメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"我们要不要把这个内容再加长一点？","en":"我们要不要把这个内容再加长一点？","ja":"我们要不要把这个内容再加长一点？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"太长会不会显得啰嗦？","target":"太长会不会显得啰嗦？","core":"会不会啰嗦","targetSpeaker":"self","pinyin":"","surface":"Wouldn't it get too long and wordy?","content":{"zh":{"literal":"Wouldn't it get too long and wordy?","intent":"用反问方式提顾虑，不直接否定对方","relation":"","emotion":"审慎、委婉、提忧","confidence":0.8,"replies":[{"zh":"我担心内容太多会冗余。"}]}}},
{"id":"c109","sourceId":109,"origin":"p100#62","scene":{"zh":"校园","en":"Campus","ja":"キャンパス"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"你知道教学楼A怎么走吗？","en":"你知道教学楼A怎么走吗？","ja":"你知道教学楼A怎么走吗？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我不太熟这边，你问问保安？","target":"我不太熟这边","core":"不太熟","targetSpeaker":"self","pinyin":"","surface":"I'm not familiar around here.","content":{"zh":{"literal":"I'm not familiar around here.","intent":"如实说明自己不熟、无法指路，建议问人","relation":"","emotion":"平静、如实、略带抱歉","confidence":0.8,"replies":[{"zh":"这条路我不太清楚，你问问别人吧。"}]}}},
{"id":"c110","sourceId":110,"origin":"p100#63","scene":{"zh":"宿舍","en":"Dorm","ja":"寮"},"relation":{"zh":"同宿舍室友","en":"Roommates","ja":"ルームメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"我放视频会不会吵到你？","en":"我放视频会不会吵到你？","ja":"我放视频会不会吵到你？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"还好，我戴着耳机。","target":"还好，我戴着耳机","core":"戴着耳机","targetSpeaker":"self","pinyin":"","surface":"It's fine, I have earphones on.","content":{"zh":{"literal":"It's fine, I have earphones on.","intent":"告知对方不受影响，打消顾虑","relation":"","emotion":"随和、体贴、宽容","confidence":0.8,"replies":[{"zh":"没事，我有耳机，听不到。"}]}}},
{"id":"c111","sourceId":111,"origin":"p100#64","scene":{"zh":"朋友","en":"Friends","ja":"友人"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"明天早上六点操场跑步吗？","en":"明天早上六点操场跑步吗？","ja":"明天早上六点操场跑步吗？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"六点对我来说太早了。","target":"六点对我来说太早了","core":"六点太早","targetSpeaker":"self","pinyin":"","surface":"Six o'clock is too early for me.","content":{"zh":{"literal":"Six o'clock is too early for me.","intent":"温和拒绝早起的邀约，语气带商量","relation":"","emotion":"坦白、无奈、商量","confidence":0.8,"replies":[{"zh":"我起不来这么早，换个时间？"}]}}},
{"id":"c112","sourceId":112,"origin":"p100#65","scene":{"zh":"校园","en":"Campus","ja":"キャンパス"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"能不能把你的复习资料发我一份？","en":"能不能把你的复习资料发我一份？","ja":"能不能把你的复习资料发我一份？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"这个是我自己整理的，不太方便外传。","target":"不太方便外传","core":"不方便外传","targetSpeaker":"self","pinyin":"","surface":"It's not convenient to share.","content":{"zh":{"literal":"It's not convenient to share.","intent":"以是自己整理为由婉拒分享资料","relation":"","emotion":"委婉、坚持、保护隐私","confidence":0.8,"replies":[{"zh":"不好意思，这份我不想发给别人。"}]}}},
{"id":"c113","sourceId":113,"origin":"p100#66","scene":{"zh":"校园","en":"Campus","ja":"キャンパス"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"搞定了。","en":"搞定了。","ja":"搞定了。"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"欠你一个人情！","target":"欠你一个人情","core":"欠你人情","targetSpeaker":"self","pinyin":"","surface":"I owe you one!","content":{"zh":{"literal":"I owe you one!","intent":"口语化地表达感谢，暗含将来愿意回报","relation":"","emotion":"感激、亲昵、承诺","confidence":0.8,"replies":[{"zh":"这次真的麻烦你了，下次我帮你。"}]}}},
{"id":"c114","sourceId":114,"origin":"p100#67","scene":{"zh":"社团","en":"Club","ja":"サークル"},"relation":{"zh":"社团负责人与成员","en":"Club organizer and member","ja":"サークル責任者とメンバー"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"周末活动需要志愿者，你来吗？","en":"周末活动需要志愿者，你来吗？","ja":"周末活动需要志愿者，你来吗？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我周末有别的安排了。","target":"我周末有别的安排了","core":"有别的安排","targetSpeaker":"self","pinyin":"","surface":"I have other plans this weekend.","content":{"zh":{"literal":"I have other plans this weekend.","intent":"以已有安排为由婉拒做志愿者","relation":"","emotion":"客观、歉意、委婉","confidence":0.8,"replies":[{"zh":"周末我已经有事了，参加不了。"}]}}},
{"id":"c115","sourceId":115,"origin":"p100#68","scene":{"zh":"自习","en":"Study room","ja":"自習"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"能不能和你换个位置？","en":"能不能和你换个位置？","ja":"能不能和你换个位置？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"可以呀，没问题。","target":"可以呀，没问题","core":"没问题","targetSpeaker":"self","pinyin":"","surface":"Sure, no problem.","content":{"zh":{"literal":"Sure, no problem.","intent":"爽快答应对方的请求","relation":"","emotion":"爽快、配合、随和","confidence":0.8,"replies":[{"zh":"好，我们换位置。"}]}}},
{"id":"c116","sourceId":116,"origin":"p100#69","scene":{"zh":"小组","en":"Group work","ja":"グループ作業"},"relation":{"zh":"同组组员","en":"Teammates","ja":"チームメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"我们直接这么写行不行？","en":"我们直接这么写行不行？","ja":"我们直接这么写行不行？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"理论上可以，但是有风险。","target":"理论上可以，但是有风险","core":"但是有风险","targetSpeaker":"self","pinyin":"","surface":"Theoretically fine, but there's risk.","content":{"zh":{"literal":"Theoretically fine, but there's risk.","intent":"先承认可行性再提醒隐患，委婉劝阻","relation":"","emotion":"审慎、担忧、讲理","confidence":0.8,"replies":[{"zh":"方法是可行的，不过需要考虑风险。"}]}}},
{"id":"c117","sourceId":117,"origin":"p100#70","scene":{"zh":"宿舍","en":"Dorm","ja":"寮"},"relation":{"zh":"同宿舍室友","en":"Roommates","ja":"ルームメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"要不要一起拼单买水果？","en":"要不要一起拼单买水果？","ja":"要不要一起拼单买水果？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我水果还有很多。","target":"我水果还有很多","core":"水果还有很多","targetSpeaker":"self","pinyin":"","surface":"I still have plenty of fruit.","content":{"zh":{"literal":"I still have plenty of fruit.","intent":"说明存货充足，婉拒拼单","relation":"","emotion":"平淡、礼貌、客观","confidence":0.8,"replies":[{"zh":"谢谢你，我暂时不用买。"}]}}},
{"id":"c118","sourceId":118,"origin":"p100#71","scene":{"zh":"校园","en":"Campus","ja":"キャンパス"},"relation":{"zh":"师生","en":"Teacher and student","ja":"先生と学生"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":null,"contextSpeaker":null,"zh":"老师，打扰您一下。","target":"打扰您一下","core":"打扰您","targetSpeaker":"self","pinyin":"","surface":"Sorry to trouble you for a moment.","content":{"zh":{"literal":"Sorry to trouble you for a moment.","intent":"向长辈或老师提问的礼貌开场白","relation":"","emotion":"尊敬、礼貌、小心","confidence":0.8,"replies":[{"zh":"老师，不好意思占用您一点时间。"}]}}},
{"id":"c119","sourceId":119,"origin":"p100#72","scene":{"zh":"校园","en":"Campus","ja":"キャンパス"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"耳机借我听一会儿？","en":"耳机借我听一会儿？","ja":"耳机借我听一会儿？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"等我听完这首歌哈。","target":"等我听完这首歌哈","core":"听完这首歌","targetSpeaker":"self","pinyin":"","surface":"Wait till I finish this song.","content":{"zh":{"literal":"Wait till I finish this song.","intent":"答应出借，延后一小段时间","relation":"","emotion":"随意、爽快、亲近","confidence":0.8,"replies":[{"zh":"我听完这一段就给你。"}]}}},
{"id":"c120","sourceId":120,"origin":"p100#73","scene":{"zh":"校园","en":"Campus","ja":"キャンパス"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"你打算投给谁？","en":"你打算投给谁？","ja":"你打算投给谁？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我还没想好。","target":"我还没想好","core":"还没想好","targetSpeaker":"self","pinyin":"","surface":"I haven't decided yet.","content":{"zh":{"literal":"I haven't decided yet.","intent":"不愿透露投票倾向，委婉回避追问","relation":"","emotion":"含糊、回避、礼貌","confidence":0.8,"replies":[{"zh":"我暂时还没有决定。"}]}}},
{"id":"c121","sourceId":121,"origin":"p100#74","scene":{"zh":"朋友","en":"Friends","ja":"友人"},"relation":{"zh":"朋友","en":"Friends","ja":"友人"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"中午一起去食堂吗？","en":"中午一起去食堂吗？","ja":"中午一起去食堂吗？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我想先去一趟超市。","target":"我想先去一趟超市","core":"先去超市","targetSpeaker":"self","pinyin":"","surface":"I want to go to the supermarket first.","content":{"zh":{"literal":"I want to go to the supermarket first.","intent":"说明前置行程，不一定是拒绝同行","relation":"","emotion":"自然、说明、留余地","confidence":0.8,"replies":[{"zh":"我先去超市，之后再去食堂。"}]}}},
{"id":"c122","sourceId":122,"origin":"p100#75","scene":{"zh":"小组","en":"Group work","ja":"グループ作業"},"relation":{"zh":"同组组员","en":"Teammates","ja":"チームメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"这个部分交给你可以吗？","en":"这个部分交给你可以吗？","ja":"这个部分交给你可以吗？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我尽量安排时间。","target":"我尽量安排时间","core":"尽量安排","targetSpeaker":"self","pinyin":"","surface":"I'll try to make time.","content":{"zh":{"literal":"I'll try to make time.","intent":"愿意承接，但不保证一定有空","relation":"","emotion":"积极、谨慎、留余地","confidence":0.8,"replies":[{"zh":"我看看能不能挤出时间。"}]}}},
{"id":"c123","sourceId":123,"origin":"p100#76","scene":{"zh":"校园","en":"Campus","ja":"キャンパス"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"这个小礼物送给你。","en":"这个小礼物送给你。","ja":"这个小礼物送给你。"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"不用这么客气！","target":"不用这么客气","core":"不用这么客气","targetSpeaker":"self","pinyin":"","surface":"No need to be so polite!","content":{"zh":{"literal":"No need to be so polite!","intent":"收到礼物时的客套，有时是推辞有时是惊喜","relation":"","emotion":"客气、亲近、惊喜","confidence":0.8,"replies":[{"zh":"你太破费啦，谢谢！"}]}}},
{"id":"c124","sourceId":124,"origin":"p100#77","scene":{"zh":"自习","en":"Study room","ja":"自習"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"能不能和你讨论一下这道题？","en":"能不能和你讨论一下这道题？","ja":"能不能和你讨论一下这道题？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我现在正在赶任务，晚点可以吗？","target":"晚点可以吗？","core":"晚点可以吗","targetSpeaker":"self","pinyin":"","surface":"Can it be a bit later?","content":{"zh":{"literal":"Can it be a bit later?","intent":"当下不方便，请求延后沟通","relation":"","emotion":"歉意、商量、无奈","confidence":0.8,"replies":[{"zh":"我现在有点忙，等下我们再聊？"}]}}},
{"id":"c125","sourceId":125,"origin":"p100#78","scene":{"zh":"校园","en":"Campus","ja":"キャンパス"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"你要不要和我一起走？","en":"你要不要和我一起走？","ja":"你要不要和我一起走？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"谢谢你，我等雨小一点再走。","target":"我等雨小一点再走","core":"等雨小一点","targetSpeaker":"self","pinyin":"","surface":"Thanks; I'll wait till the rain eases a bit.","content":{"zh":{"literal":"Thanks; I'll wait till the rain eases a bit.","intent":"感谢好意，说明自己的计划","relation":"","emotion":"感激、从容、坚持","confidence":0.8,"replies":[{"zh":"我打算等雨小一些再出发。"}]}}},
{"id":"c126","sourceId":126,"origin":"p100#79","scene":{"zh":"宿舍","en":"Dorm","ja":"寮"},"relation":{"zh":"同宿舍室友","en":"Roommates","ja":"ルームメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"要不要周末一起去逛商圈？","en":"要不要周末一起去逛商圈？","ja":"要不要周末一起去逛商圈？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我预算不太够。","target":"我预算不太够","core":"预算不够","targetSpeaker":"self","pinyin":"","surface":"My budget isn't quite enough.","content":{"zh":{"literal":"My budget isn't quite enough.","intent":"以资金原因婉拒去逛街","relation":"","emotion":"无奈、坦诚、歉意","confidence":0.8,"replies":[{"zh":"我最近花钱比较多，先不去了。"}]}}},
{"id":"c127","sourceId":127,"origin":"p100#80","scene":{"zh":"小组","en":"Group work","ja":"グループ作業"},"relation":{"zh":"师生","en":"Teacher and student","ja":"先生と学生"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"你们这个项目还有什么不足？","en":"你们这个项目还有什么不足？","ja":"你们这个项目还有什么不足？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我们还有很多地方有待完善。","target":"有待完善","core":"有待完善","targetSpeaker":"self","pinyin":"","surface":"It still needs improvement.","content":{"zh":{"literal":"It still needs improvement.","intent":"较正式谦虚地承认项目存在不足","relation":"","emotion":"谦逊、客观、谨慎","confidence":0.8,"replies":[{"zh":"我们还有不少可以优化的地方。"}]}}},
{"id":"c128","sourceId":128,"origin":"p100#81","scene":{"zh":"校园","en":"Campus","ja":"キャンパス"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"平板借我看一下课件？","en":"平板借我看一下课件？","ja":"平板借我看一下课件？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"里面有我的私人笔记，不太方便。","target":"里面有我的私人笔记，不太方便","core":"私人笔记","targetSpeaker":"self","pinyin":"","surface":"It has my private notes, so it's not convenient.","content":{"zh":{"literal":"It has my private notes, so it's not convenient.","intent":"以隐私为由婉拒出借设备","relation":"","emotion":"委婉、坚持、抱歉","confidence":0.8,"replies":[{"zh":"不好意思，里面有私人内容。"}]}}},
{"id":"c129","sourceId":129,"origin":"p100#82","scene":{"zh":"校园","en":"Campus","ja":"キャンパス"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"好久不见！最近怎么样？","en":"好久不见！最近怎么样？","ja":"好久不见！最近怎么样？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"还行，就那样。","target":"还行，就那样","core":"就那样","targetSpeaker":"self","pinyin":"","surface":"It's okay, just so-so.","content":{"zh":{"literal":"It's okay, just so-so.","intent":"中性平淡地回答，不想深入聊近况","relation":"","emotion":"平淡、疏离、回避","confidence":0.8,"replies":[{"zh":"平平常常，和之前差不多。"}]}}},
{"id":"c130","sourceId":130,"origin":"p100#83","scene":{"zh":"社团","en":"Club","ja":"サークル"},"relation":{"zh":"社团负责人与成员","en":"Club organizer and member","ja":"サークル責任者とメンバー"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"谁愿意负责宣传？","en":"谁愿意负责宣传？","ja":"谁愿意负责宣传？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我可以尝试一下。","target":"我可以尝试一下","core":"尝试一下","targetSpeaker":"self","pinyin":"","surface":"I can give it a shot.","content":{"zh":{"literal":"I can give it a shot.","intent":"主动认领任务，语气谦虚","relation":"","emotion":"主动、谦虚、谨慎","confidence":0.8,"replies":[{"zh":"宣传这块我愿意试一试。"}]}}},
{"id":"c131","sourceId":131,"origin":"p100#84","scene":{"zh":"校园","en":"Campus","ja":"キャンパス"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"这个菜好吃吗？","en":"这个菜好吃吗？","ja":"这个菜好吃吗？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"看个人口味吧。","target":"看个人口味吧","core":"看个人口味","targetSpeaker":"self","pinyin":"","surface":"Depends on personal taste.","content":{"zh":{"literal":"Depends on personal taste.","intent":"不给绝对评价，表示喜好因人而异","relation":"","emotion":"中立、客观、随和","confidence":0.8,"replies":[{"zh":"每个人口味不一样，你可以试试。"}]}}},
{"id":"c132","sourceId":132,"origin":"p100#85","scene":{"zh":"宿舍","en":"Dorm","ja":"寮"},"relation":{"zh":"同宿舍室友","en":"Roommates","ja":"ルームメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"能不能帮我关一下灯？","en":"能不能帮我关一下灯？","ja":"能不能帮我关一下灯？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"好嘞。","target":"好嘞","core":"好嘞","targetSpeaker":"self","pinyin":"","surface":"Got it!","content":{"zh":{"literal":"Got it!","intent":"口语爽快答应，熟人之间常用","relation":"","emotion":"爽快、随和、亲切","confidence":0.8,"replies":[{"zh":"没问题。"}]}}},
{"id":"c133","sourceId":133,"origin":"p100#86","scene":{"zh":"自习","en":"Study room","ja":"自習"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"明天早上八点图书馆自习吗？","en":"明天早上八点图书馆自习吗？","ja":"明天早上八点图书馆自习吗？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我明天早上要去办手续。","target":"我明天早上要去办手续","core":"办手续","targetSpeaker":"self","pinyin":"","surface":"I need to handle some paperwork tomorrow morning.","content":{"zh":{"literal":"I need to handle some paperwork tomorrow morning.","intent":"客观事务冲突，婉拒邀约","relation":"","emotion":"客观、歉意、平淡","confidence":0.8,"replies":[{"zh":"明天早上我有事，没法去自习。"}]}}},
{"id":"c134","sourceId":134,"origin":"p100#87","scene":{"zh":"小组","en":"Group work","ja":"グループ作業"},"relation":{"zh":"同组组员","en":"Teammates","ja":"チームメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"我们直接照搬这个方案行不行？","en":"我们直接照搬这个方案行不行？","ja":"我们直接照搬这个方案行不行？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"最好不要直接照搬。","target":"最好不要直接照搬","core":"不要照搬","targetSpeaker":"self","pinyin":"","surface":"Better not to copy it directly.","content":{"zh":{"literal":"Better not to copy it directly.","intent":"温和劝阻，不生硬命令","relation":"","emotion":"委婉、关切、建议","confidence":0.8,"replies":[{"zh":"直接照搬不太合适，我们改一改。"}]}}},
{"id":"c135","sourceId":135,"origin":"p100#88","scene":{"zh":"线上","en":"Online chat","ja":"オンライン"},"relation":{"zh":"班干部与同学","en":"Class rep and classmate","ja":"学級委員とクラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"周五下午要开班会","en":"周五下午要开班会","ja":"周五下午要开班会"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"知道了，我会准时到。","target":"知道了，我会准时到","core":"知道了","targetSpeaker":"self","pinyin":"","surface":"Got it, I'll be there on time.","content":{"zh":{"literal":"Got it, I'll be there on time.","intent":"确认通知，承诺按时参加","relation":"","emotion":"认真、配合、可靠","confidence":0.8,"replies":[{"zh":"收到，我不会迟到。"}]}}},
{"id":"c136","sourceId":136,"origin":"p100#89","scene":{"zh":"校园","en":"Campus","ja":"キャンパス"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"伞借我，我很快回来还给你。","en":"伞借我，我很快回来还给你。","ja":"伞借我，我很快回来还给你。"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"行，小心一点。","target":"行，小心一点","core":"小心一点","targetSpeaker":"self","pinyin":"","surface":"Okay, be careful.","content":{"zh":{"literal":"Okay, be careful.","intent":"答应出借并附带一句关心","relation":"","emotion":"爽快、关怀、亲切","confidence":0.8,"replies":[{"zh":"拿去，路上注意安全。"}]}}},
{"id":"c137","sourceId":137,"origin":"p100#90","scene":{"zh":"宿舍","en":"Dorm","ja":"寮"},"relation":{"zh":"同宿舍室友","en":"Roommates","ja":"ルームメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"要不要一起打游戏？","en":"要不要一起打游戏？","ja":"要不要一起打游戏？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我今天想把作业写完。","target":"我今天想把作业写完","core":"把作业写完","targetSpeaker":"self","pinyin":"","surface":"I want to finish my homework today.","content":{"zh":{"literal":"I want to finish my homework today.","intent":"说明学习计划，婉拒游戏邀约","relation":"","emotion":"专注、坚定、平静","confidence":0.8,"replies":[{"zh":"我打算写完作业，就不玩啦。"}]}}},
{"id":"c138","sourceId":138,"origin":"p100#91","scene":{"zh":"校园","en":"Campus","ja":"キャンパス"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":null,"contextSpeaker":null,"zh":"这个地方我是不是理解错了？","target":"我是不是理解错了？","core":"理解错了吗","targetSpeaker":"self","pinyin":"","surface":"Did I misunderstand this part?","content":{"zh":{"literal":"Did I misunderstand this part?","intent":"带疑问与对方探讨，委婉求证","relation":"","emotion":"疑惑、虚心、求助","confidence":0.8,"replies":[{"zh":"我不确定我的理解对不对，你帮我看看？"}]}}},
{"id":"c139","sourceId":139,"origin":"p100#92","scene":{"zh":"校园","en":"Campus","ja":"キャンパス"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"活动结束之后要不要一起聚餐？","en":"活动结束之后要不要一起聚餐？","ja":"活动结束之后要不要一起聚餐？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我后面还有别的安排。","target":"我后面还有别的安排","core":"还有安排","targetSpeaker":"self","pinyin":"","surface":"I have other plans afterward.","content":{"zh":{"literal":"I have other plans afterward.","intent":"婉拒活动结束后的聚餐邀约","relation":"","emotion":"客观、歉意、委婉","confidence":0.8,"replies":[{"zh":"活动结束我有事，没法一起吃饭。"}]}}},
{"id":"c140","sourceId":140,"origin":"p100#93","scene":{"zh":"自习","en":"Study room","ja":"自習"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"能不能小声一点？","en":"能不能小声一点？","ja":"能不能小声一点？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"哎呀，不好意思！","target":"哎呀，不好意思","core":"不好意思","targetSpeaker":"self","pinyin":"","surface":"Ah, sorry about that!","content":{"zh":{"literal":"Ah, sorry about that!","intent":"意识到喧哗打扰别人，立刻道歉","relation":"","emotion":"愧疚、慌忙、歉意","confidence":0.8,"replies":[{"zh":"抱歉，我马上压低声音。"}]}}},
{"id":"c141","sourceId":141,"origin":"p100#94","scene":{"zh":"小组","en":"Group work","ja":"グループ作業"},"relation":{"zh":"同组组员","en":"Teammates","ja":"チームメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"这个bug你来修一下好不好？","en":"这个bug你来修一下好不好？","ja":"这个bug你来修一下好不好？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我可以试着找找原因。","target":"我可以试着找找原因","core":"试着找原因","targetSpeaker":"self","pinyin":"","surface":"I can try to look for the cause.","content":{"zh":{"literal":"I can try to look for the cause.","intent":"愿意尝试排查，但不保证一定修好","relation":"","emotion":"积极、谨慎、尽责","confidence":0.8,"replies":[{"zh":"我尝试排查一下这个问题。"}]}}},
{"id":"c142","sourceId":142,"origin":"p100#95","scene":{"zh":"校园","en":"Campus","ja":"キャンパス"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"你这个书包好好看！","en":"你这个书包好好看！","ja":"你这个书包好好看！"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"还好吧，随便买的。","target":"还好吧，随便买的","core":"随便买的","targetSpeaker":"self","pinyin":"","surface":"It's okay, just bought it casually.","content":{"zh":{"literal":"It's okay, just bought it casually.","intent":"收到夸奖后的谦虚客套","relation":"","emotion":"谦虚、随意、低调","confidence":0.8,"replies":[{"zh":"谢谢，就是随便挑的。"}]}}},
{"id":"c143","sourceId":143,"origin":"p100#96","scene":{"zh":"校园","en":"Campus","ja":"キャンパス"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"剪刀借我用一下？","en":"剪刀借我用一下？","ja":"剪刀借我用一下？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"在抽屉里，你自己拿。","target":"在抽屉里，你自己拿","core":"你自己拿","targetSpeaker":"self","pinyin":"","surface":"It's in the drawer; help yourself.","content":{"zh":{"literal":"It's in the drawer; help yourself.","intent":"同意借用并告知物品位置","relation":"","emotion":"大方、随意、爽快","confidence":0.8,"replies":[{"zh":"给你，就在抽屉里面。"}]}}},
{"id":"c144","sourceId":144,"origin":"p100#97","scene":{"zh":"朋友","en":"Friends","ja":"友人"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"下午去游泳馆游泳吗？","en":"下午去游泳馆游泳吗？","ja":"下午去游泳馆游泳吗？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我没有带泳衣。","target":"我没有带泳衣","core":"没带泳衣","targetSpeaker":"self","pinyin":"","surface":"I didn't bring a swimsuit.","content":{"zh":{"literal":"I didn't bring a swimsuit.","intent":"客观缺少物品，婉拒邀约","relation":"","emotion":"无奈、坦诚、抱歉","confidence":0.8,"replies":[{"zh":"不好意思，我没带装备。"}]}}},
{"id":"c145","sourceId":145,"origin":"p100#98","scene":{"zh":"小组","en":"Group work","ja":"グループ作業"},"relation":{"zh":"同组组员","en":"Teammates","ja":"チームメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"那我们今天讨论到这里？","en":"那我们今天讨论到这里？","ja":"那我们今天讨论到这里？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"好，有问题我们线上沟通。","target":"有问题我们线上沟通","core":"线上沟通","targetSpeaker":"self","pinyin":"","surface":"If there's an issue, we'll talk online.","content":{"zh":{"literal":"If there's an issue, we'll talk online.","intent":"结束线下讨论，约定线上沟通","relation":"","emotion":"平和、收尾、配合","confidence":0.8,"replies":[{"zh":"好，后面有疑问我们在群里说。"}]}}},
{"id":"c146","sourceId":146,"origin":"p100#99","scene":{"zh":"宿舍","en":"Dorm","ja":"寮"},"relation":{"zh":"同宿舍室友","en":"Roommates","ja":"ルームメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"能不能帮我带一杯奶茶？","en":"能不能帮我带一杯奶茶？","ja":"能不能帮我带一杯奶茶？"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"我不一定经过奶茶店。","target":"我不一定经过奶茶店","core":"不一定经过","targetSpeaker":"self","pinyin":"","surface":"I might not pass by the milk tea shop.","content":{"zh":{"literal":"I might not pass by the milk tea shop.","intent":"以路线不确定为由婉拒帮带奶茶","relation":"","emotion":"委婉、歉意、客观","confidence":0.8,"replies":[{"zh":"我路线不确定，不一定路过。"}]}}},
{"id":"c147","sourceId":147,"origin":"p100#100","scene":{"zh":"校园","en":"Campus","ja":"キャンパス"},"relation":{"zh":"同学","en":"Classmates","ja":"クラスメイト"},"speaker":{"zh":"我","en":"You","ja":"あなた"},"context":{"zh":"搞定啦。","en":"搞定啦。","ja":"搞定啦。"},"contextSpeaker":{"zh":"对方","en":"They","ja":"相手"},"zh":"辛苦你啦！","target":"辛苦你啦","core":"辛苦你啦","targetSpeaker":"self","pinyin":"","surface":"Thanks for the hard work!","content":{"zh":{"literal":"Thanks for the hard work!","intent":"非常常用的道谢，适合同学、组员之间","relation":"","emotion":"感激、亲昵、真诚","confidence":0.8,"replies":[{"zh":"麻烦你了，真的感谢。"}]}}}
];

/* 语料条数，方便调试 */
const CORPUS_SIZE = CORPUS.length;

/* =========================================================
   Echo · 内容数据（多语言就绪版）
   ---------------------------------------------------------
   ★ 结构约定
   - zh / pinyin / surface / examples / line / option 的 zh 字段
     = 被讲解的中文原文，永远保留中文，不随语言切换。
   - content: { en: {...}, zh: {...} }
     = 讲解文字，按"教学语言"分键存放。
     现在是英语（默认）和中文（内部校对用）。

   ★ 新增一门教学语言（例如日语）时，只需三步：
     1. 复制 content.en 这一块，键名改成 ja，逐条翻译；
     2. 在 i18n.js 的 LANGS 里加 ja: { label: "日本語" }；
     3. 什么都不用改，右下角"讲解语言"下拉会自动多出日语选项。
     缺字段不会报错：pick() 会回落到英语，只出现半截日语。
   ========================================================= */

/* ---------- 板块 01：场景解码 ---------- */
const DECODE = [
  {
    id: "xingba",
    zh: "行吧",
    target: "行吧",
    pinyin: "xíng ba",
    surface: "好的，我同意。",
    content: {
      ja: {
        literal: "はい、了解しました。",
        intent:
          "従うけれど、納得はしていない。音が下がり、少し間が空く——「わかった、もう議論はしない」に近い。",
        relation:
          "渋々の承諾。ここでさらに押すと、エスカレートさせるのはあなたの側になる。",
        emotion: "渋々の承諾",
        confidence: 0.85,
        replies: [
          { zh: "那就按你说的来。", ja: "では、あなたの言うとおりにしましょう。" },
          {
            zh: "感觉你不太情愿，要不换个方案？",
            ja: "あまり乗り気じゃなさそうですが、別の案を試してみますか？",
          },
        ],
      },
      en: {
        literal: "Okay, I agree.",
        intent:
          "I'll go along with it, but I'm not happy about it. The pitch drops and there's a short pause — closer to “you win, I'm done arguing.”",
        relation:
          "A decision accepted under protest. If you keep pushing now, you become the one escalating.",
        emotion: "Reluctant yes",
        confidence: 0.85,
        replies: [
          { zh: "那就按你说的来。", en: "Let's do it your way, then." },
          {
            zh: "感觉你不太情愿，要不换个方案？",
            en: "You don't sound convinced — shall we try another option?",
          },
        ],
      },
      zh: {
        intent: "我不太情愿，但不想再争了。语气下沉、后面带一点停顿，更接近“行，你说了算”。",
        relation: "勉强接受，但保留了不满。这时候继续推，升级矛盾的人就变成你了。",
        emotion: "勉强同意",
        confidence: 0.85,
        replies: [
          { zh: "那就按你说的来。", en: "Let's do it your way, then." },
          { zh: "感觉你不太情愿，要不换个方案？", en: "You don't sound convinced — shall we try another option?" },
        ],
      },
    },
  },
  {
    id: "gaitian",
    zh: "改天请你吃饭",
    target: "改天",
    pinyin: "gǎi tiān qǐng nǐ chī fàn",
    surface: "以后找一天请你吃饭。",
    content: {
      ja: {
        literal: "いつかご飯をごちそうします。",
        intent:
          "たいていは温かい別れの挨拶で、本気の誘いではない。本気の人はその場で日付を言う。",
        relation: "何も約束せずに友好的でいる。善意ではあるが、予定ではない。",
        emotion: "社交辞令",
        confidence: 0.8,
        replies: [
          { zh: "好啊，下次一定。", ja: "いいですね、次こそぜひ。" },
          { zh: "说定了，你可别忘了。", ja: "決まりですね、忘れないでください。" },
        ],
      },
      en: {
        literal: "I'll treat you to a meal someday.",
        intent:
          "Usually a warm goodbye, not a real invitation. Someone who means it names a day on the spot.",
        relation:
          "Keeps things friendly without committing to anything. Goodwill — not a plan.",
        emotion: "Polite warmth",
        confidence: 0.8,
        replies: [
          { zh: "好啊，下次一定。", en: "Sounds good — next time for sure." },
          { zh: "说定了，你可别忘了。", en: "Deal — don't forget." },
        ],
      },
      zh: {
        intent: "多数时候只是道别时的客套。真想请你的人，会当场说出具体哪一天。",
        relation: "维持友好，但不作任何承诺。是善意，不是计划。",
        emotion: "客气寒暄",
        confidence: 0.8,
        replies: [
          { zh: "好啊，下次一定。", en: "Sounds good — next time for sure." },
          { zh: "说定了，你可别忘了。", en: "Deal — don't forget." },
        ],
      },
    },
  },
  {
    id: "zaishuo",
    zh: "再说吧",
    target: "再说",
    pinyin: "zài shuō ba",
    surface: "以后再讨论这件事。",
    content: {
      ja: {
        literal: "また後で話しましょう。",
        intent:
          "柔らかい断り。言葉はドアを開けたままにするが、意味は閉めている。本当に望んでいるなら、続けて質問が来るはず。",
        relation:
          "正面から断らずに顔を立てている——つまり、もう聞き直さないほうがいい。",
        emotion: "婉曲な断り",
        confidence: 0.75,
        replies: [
          { zh: "好，那我先放着。", ja: "はい、ではこちらで預かっておきます。" },
          { zh: "明白，有变化随时找我。", ja: "了解です。何か変わったら連絡してください。" },
        ],
      },
      en: {
        literal: "We'll talk about it later.",
        intent:
          "A soft no. The words leave the door open; the meaning closes it. If they wanted it, there would be a follow-up question.",
        relation:
          "Saving your face by not rejecting you outright — which also means you shouldn't ask again.",
        emotion: "Soft refusal",
        confidence: 0.75,
        replies: [
          { zh: "好，那我先放着。", en: "Alright, I'll leave it with you." },
          { zh: "明白，有变化随时找我。", en: "Got it — let me know if anything changes." },
        ],
      },
      zh: {
        intent: "委婉的拒绝。字面留了余地，实际等于“不行”，只是不想让你当面难堪。",
        relation: "给你留面子，同时也在说“别再问了”。",
        emotion: "婉拒",
        confidence: 0.75,
        replies: [
          { zh: "好，那我先放着。", en: "Alright, I'll leave it with you." },
          { zh: "明白，有变化随时找我。", en: "Got it — let me know if anything changes." },
        ],
      },
    },
  },
  {
    id: "suiyi",
    zh: "你随意",
    target: "随意",
    pinyin: "nǐ suí yì",
    surface: "你想怎样就怎样。",
    content: {
      ja: {
        literal: "好きにしてください。",
        intent:
          "不機嫌で、もう話す気もない。淡々と言われると、しばしば言葉と逆の意味になる。",
        relation: "立ち止まって様子を見るべき合図で、進めてよいという許可ではない。",
        emotion: "静かな不満",
        confidence: 0.7,
        replies: [
          { zh: "你更想选哪个？我听你的。", ja: "どちらがいいですか？合わせますよ。" },
          { zh: "我们商量一下再定吧。", ja: "一緒に相談してから決めましょう。" },
        ],
      },
      en: {
        literal: "Do as you like.",
        intent:
          "I'm not happy, and I'm done discussing it. Said flatly, it often means the opposite of the words.",
        relation: "A cue to stop and check in — not permission to go ahead.",
        emotion: "Quiet displeasure",
        confidence: 0.7,
        replies: [
          { zh: "你更想选哪个？我听你的。", en: "Which would you prefer? I'll follow your call." },
          { zh: "我们商量一下再定吧。", en: "Let's decide this together." },
        ],
      },
      zh: {
        intent: "我其实不满意，但不想再说了。语气平的时候，意思常常和字面相反。",
        relation: "喊停的信号，不是放行的许可。",
        emotion: "不悦",
        confidence: 0.7,
        replies: [
          { zh: "你更想选哪个？我听你的。", en: "Which would you prefer? I'll follow your call." },
          { zh: "我们商量一下再定吧。", en: "Let's decide this together." },
        ],
      },
    },
  },
  {
    id: "chabuduo",
    zh: "差不多吧",
    target: "差不多",
    pinyin: "chà bu duō ba",
    surface: "大致上可以。",
    content: {
      ja: {
        literal: "だいたい大丈夫です。",
        intent:
          "良くはないが、わざわざ言わない。中国語話者は本心から褒めるときははっきり言う——「挺好的」。含みを持たせた言い方は、たいてい丁寧な「いいえ」だ。",
        relation:
          "角を立てずに不満を示している。具体的な質問を一つ投げれば、本音が出てくる。",
        emotion: "いまいち",
        confidence: 0.65,
        replies: [
          { zh: "有没有哪一点你想改？", ja: "直したいところはありますか？" },
          { zh: "那我再改一版给你看。", ja: "ではもう一版直して見せますね。" },
        ],
      },
      en: {
        literal: "Roughly acceptable.",
        intent:
          "Not great, but I won't spell it out. Chinese speakers praise plainly when they mean it — 「挺好的」. Anything hedged is usually a polite no.",
        relation:
          "Keeping the peace while signalling disapproval. Ask one specific question and you'll get the real answer.",
        emotion: "Lukewarm",
        confidence: 0.65,
        replies: [
          { zh: "有没有哪一点你想改？", en: "Is there one thing you'd change?" },
          { zh: "那我再改一版给你看。", en: "I'll do another version and show you." },
        ],
      },
      zh: {
        intent: "不太好，但懒得细说，也给你留面子。真觉得好时，一般会直接说“挺好的”。",
        relation: "一边维持和气，一边表达不满。问一个具体的问题，才能拿到真实答案。",
        emotion: "敷衍",
        confidence: 0.65,
        replies: [
          { zh: "有没有哪一点你想改？", en: "Is there one thing you'd change?" },
          { zh: "那我再改一版给你看。", en: "I'll do another version and show you." },
        ],
      },
    },
  },
  {
    id: "mafanni",
    zh: "麻烦你了",
    target: "麻烦",
    pinyin: "má fan nǐ le",
    surface: "给你添麻烦了。",
    content: {
      ja: {
        literal: "お手数をおかけします。",
        intent:
          "依頼の前の定型の前置きで、謝罪ではない。本当の依頼は必ずそのすぐ後に来る。",
        relation:
          "命令に聞こえないよう依頼を柔らかくしている。それでも手伝いは期待されている。",
        emotion: "丁寧な依頼",
        confidence: 0.9,
        replies: [
          { zh: "不麻烦，你说。", ja: "大丈夫ですよ、どうぞ。" },
          { zh: "没问题，我来。", ja: "問題ありません、やりますよ。" },
        ],
      },
      en: {
        literal: "Sorry to trouble you.",
        intent:
          "The standard opener before a request — not an apology. The actual ask always comes right after it.",
        relation: "Softening the request so it doesn't feel like an order. The favour is still expected.",
        emotion: "Polite request",
        confidence: 0.9,
        replies: [
          { zh: "不麻烦，你说。", en: "No trouble — go ahead." },
          { zh: "没问题，我来。", en: "Sure, I'll handle it." },
        ],
      },
      zh: {
        intent: "请求别人帮忙前的标准开场，不是道歉。真正的请求紧跟在这句后面。",
        relation: "把请求说软一点，别像命令。但忙还是照帮。",
        emotion: "礼貌请求",
        confidence: 0.9,
        replies: [
          { zh: "不麻烦，你说。", en: "No trouble — go ahead." },
          { zh: "没问题，我来。", en: "Sure, I'll handle it." },
        ],
      },
    },
  },
];

/* ---------- 板块 02：每日词卡 ---------- */
const WORDS = [
  {
    id: "xingba-card",
    word: "行吧",
    pinyin: "xíng ba",
    content: {
      ja: {
        trap: "「はい」の一言として受け取り、同意を得たと思って先に進んでしまう。",
        real: "同意ではあるが、不満がくっついたまま。短くなるほど同意の度合いは下がる。抑揚のない「行吧」は「わかった、もう争わない」に近い。",
      },
      en: {
        trap: "Heard as a plain yes, so you take it as consent and move on.",
        real: "Consent with a complaint still attached. The shorter it gets, the less it is agreement — a flat 「行吧」 is closer to “you win, I'm done arguing”.",
      },
      zh: {
        trap: "当成一句普通的“好”，于是真的以为对方同意了。",
        real: "同意，但那句不满还挂着。越短越不像同意：平平的一句“行吧”，更接近“行吧，你说了算，我不争了”。",
      },
    },
    examples: [
      { zh: "你下楼买饭吗？——行吧。", en: "Going down for food? — Alright then.", ja: "ご飯買いに行く？——いいよ。" },
      { zh: "明天上线前改一下。——行吧。", en: "Change it before tomorrow's release. — Alright.", ja: "明日のリリース前に直して。——はい。" },
    ],
  },
  {
    id: "suibian",
    word: "随便",
    pinyin: "suí biàn",
    content: {
      ja: {
        trap: "「whatever you want」と直訳して、本当に相手に選ばせてしまう。そして相手が望まないものを選ぶ。",
        real: "「決めていいけど、ちゃんと決めて」。こう言う人にはたいてい答えがある。開かれた質問ではなく、二つの選択肢を出そう。",
      },
      en: {
        trap: "Read as “whatever you want”, so you let them choose — and then pick something they didn't want.",
        real: "“You decide, but decide well.” People who say it usually have an answer in mind. Offer two options instead of an open question, and you'll find out what it is.",
      },
      zh: {
        trap: "直译成 whatever you want，于是真的让对方决定。",
        real: "我让你决定，但你得决定得好。说“随便”的人，通常心里有答案。别问开放式问题，给两个选项。",
      },
    },
    examples: [
      { zh: "吃什么？——随便。", en: "What shall we eat? — Whatever.", ja: "何食べる？——なんでもいいよ。" },
      {
        zh: "晚上想吃什么？你定。——随便。",
        en: "What do you want for dinner? You decide. — Whatever.",
        ja: "夜ご飯何食べたい？決めて。——なんでもいい。",
      },
    ],
  },
  {
    id: "suanle",
    word: "算了",
    pinyin: "suàn le",
    content: {
      ja: {
        trap: "「忘れよう」と受け取って、説明を続けてしまう。",
        real: "失望していて、これ以上聞きたくない。この一言で話はたいてい終わる。有効なのは、静かに一度だけ「話したい？」と聞くこと。",
      },
      en: {
        trap: "Heard as “let's forget it”, so you keep explaining.",
        real: "I'm disappointed and I don't want to hear more. It usually ends the topic. The one useful move: ask once, quietly, whether they want to talk about it.",
      },
      zh: {
        trap: "以为是“忘记这件事吧”，于是继续说下去。",
        real: "我已经失望了，不想再听解释。这句说完，话题基本结束。唯一有用的一步，是轻声问一句还想不想聊。",
      },
    },
    examples: [
      { zh: "算了，你别说了。", en: "Forget it. Stop talking.", ja: "もういい、言わないで。" },
      { zh: "今天几号来着？——算了。", en: "What's the date today? — Forget it.", ja: "今日何日だっけ？——もういい。" },
    ],
  },
  {
    id: "gaitian-card",
    word: "改天",
    pinyin: "gǎi tiān",
    content: {
      ja: {
        trap: "本当に日を改めるのだと思って、来ない約束を待ってしまう。",
        real: "丁寧な断りで、ドアは少しだけ開けてある。本気なら、その場で日付が出る。日付のない「改天」は、続きがないという意味。",
      },
      en: {
        trap: "Taken as a real rain check, so you wait for a date that never comes.",
        real: "A no that keeps the door politely ajar. Someone who means it names a day in the same breath. 「改天」 with no date attached means there is no follow-up.",
      },
      zh: {
        trap: "以为是真的改期，于是等一个不会来的日子。",
        real: "体面的拒绝，门只留了一条缝。真想见的人，会顺手给出一个日子。没带日期的“改天”，就是没有下文。",
      },
    },
    examples: [
      {
        zh: "这周有点忙，改天吧。",
        en: "A bit busy this week — some other day.",
        ja: "今週はちょっと忙しいから、また今度ね。",
      },
      {
        zh: "改天请你吃饭啊！",
        en: "I'll treat you to a meal one of these days!",
        ja: "今度ご飯おごるね！",
      },
    ],
  },
  {
    id: "zaikankan-card",
    word: "再看看",
    pinyin: "zài kàn kan",
    content: {
      ja: {
        trap: "まだ検討中なのだと思って、説明を続けてしまう。",
        real: "礼儀正しい停止線。誰の面子も傷つけずに会話を終わらせる。次の「見る」は来ない。",
      },
      en: {
        trap: "Read as genuine interest, so you keep pitching.",
        real: "A polite stop sign. It ends the conversation without anyone losing face — and there is no next look.",
      },
      zh: {
        trap: "以为对方真的还在考虑，于是继续介绍。",
        real: "礼貌的终止符。把话停在这里，谁也不用丢面子；没有下一次“看”。",
      },
    },
    examples: [
      {
        zh: "好的，那我再看看。",
        en: "Okay, I'll take another look then.",
        ja: "わかりました、ではまた見てみます。",
      },
      {
        zh: "我再看看，需要再叫你。",
        en: "I'll look around — I'll call you if I need to.",
        ja: "もう少し見ます。必要なら声をかけます。",
      },
    ],
  },
  {
    id: "keqi",
    word: "客气",
    pinyin: "kè qi",
    content: {
      ja: {
        trap: "礼儀正しさを褒める言葉だと思ってしまう。",
        real: "正反対の二つの使い方。「你太客气了」は気遣いへの感謝、「别这么客气」は「他人行儀だ」という指摘。同じ語なのに、方向が逆。",
      },
      en: {
        trap: "Assumed to be a compliment about good manners.",
        real: "Two opposite uses. 「你太客气了」 thanks you for being thoughtful; 「别这么客气」 means you're treating me like a stranger. Same word, opposite directions.",
      },
      zh: {
        trap: "以为是夸奖别人有礼貌。",
        real: "分两种：“你太客气了”是感谢你的周到；“别这么客气”是在暗示你见外了。同一个词，两个方向。",
      },
    },
    examples: [
      { zh: "你太客气了。", en: "You're too kind. (a thank-you)", ja: "ご丁寧に、ありがとうございます。" },
      { zh: "都是自己人，别这么客气。", en: "We're close — don't be so formal.", ja: "身内なんだから、そんなにかしこまらないで。" },
    ],
  },
  {
    id: "mafanni",
    word: "麻烦你",
    pinyin: "má fan nǐ",
    content: {
      ja: {
        trap: "謝罪だと思って「没关系」と返し、用件を聞き逃してしまう。",
        real: "依頼の前置きで、謝罪ではない。その後に続く言葉が本当の用件——前置きではなく、そちらに答える。",
      },
      en: {
        trap: "Taken as an apology, so you answer “没关系” and the request gets lost.",
        real: "A request opener, not an apology. Whatever follows it is the actual ask — answer that, not the opener.",
      },
      zh: {
        trap: "以为是在道歉，于是回一句“没关系”，然后没听清对方要什么。",
        real: "这是请求的开场白，不是道歉。后面紧跟的那句才是正事。",
      },
    },
    examples: [
      { zh: "麻烦你帮我带杯咖啡。", en: "Could you grab me a coffee?", ja: "コーヒーを一杯買ってきてもらえますか。" },
      { zh: "麻烦你了，真不好意思。", en: "Sorry to trouble you.", ja: "お手数をおかけして、本当にすみません。" },
    ],
  },
  {
    id: "yisi",
    word: "意思",
    pinyin: "yì si",
    content: {
      ja: {
        trap: "英語の “meaning” とだけ理解してしまう。",
        real: "中国語で最も難しい語の一つ。意思意思（気持ちばかりの贈り物）、没意思（つまらない）、小意思（お安い御用）。意味は周りの文が決める。",
      },
      en: {
        trap: "Treated as the English word “meaning” and nothing else.",
        real: "One of the hardest words in Chinese: 意思意思 (a small token gift), 没意思 (boring, pointless), 小意思 (no trouble at all). The word changes with the sentence around it.",
      },
      zh: {
        trap: "只当成英文的 meaning。",
        real: "中文里最难的词之一：意思意思（送礼）、没意思（无聊）、小意思（不客气）。词义完全由句子决定。",
      },
    },
    examples: [
      { zh: "一点小意思，你收下。", en: "Just a small token — please take it.", ja: "ほんの気持ちばかりですが、どうぞ。" },
      { zh: "这电影真没意思。", en: "This film is so boring.", ja: "この映画、本当につまらない。" },
    ],
  },
  {
    id: "didiao",
    word: "低调",
    pinyin: "dī diào",
    content: {
      ja: {
        trap: "能力がない、見せたくないのだと思ってしまう。",
        real: "褒め言葉。低调と言うのは、ひけらかさないことを褒める——中国の職場文化では、好かれるための安全な生き方でもある。",
      },
      en: {
        trap: "Assumed to mean having no ability, or being afraid to show it.",
        real: "A compliment. Calling someone 低调 praises them for not showing off — and in Chinese workplace culture it's often the safer way to be liked.",
      },
      zh: {
        trap: "以为是没能力、不敢表现。",
        real: "一种被称赞的品质。夸你“低调”，是夸你不炫耀。在中文职场里，这常常也是更安全的活法。",
      },
    },
    examples: [
      { zh: "他考了第一，但很低调。", en: "He came first, but keeps a low profile.", ja: "彼は一番になったけれど、とても控えめだ。" },
      { zh: "你太低调了。", en: "You're too modest.", ja: "あなたは控えめすぎるよ。" },
    ],
  },
];

/* ---------- 板块 03：角色扮演 ---------- */
const ROLEPLAY = [
  {
    id: "roommate",
    label: { en: "Scene 1 · Roommates", zh: "情景一 · 室友之间", ja: "シーン1 · ルームメイト" },
    line: {
      zh: "你东西怎么放我桌上了？",
      en: "Why is your stuff on my desk?",
      ja: "どうして君の物が僕の机の上にあるの？",
    },
    options: [
      {
        zh: "不是我放的，你别乱说。",
        en: "I didn't put it there — don't accuse me.",
        ja: "僕じゃない、勝手に決めつけないで。",
        ok: false,
        note: {
          en: "Denying first turns a small annoyance into a fight. Chinese speakers usually fix the thing first and work out who's at fault later.",
          zh: "先反驳，会把一件小事升级成争执。中文里通常先处理事，再谈责任。",
          ja: "まず否定すると、小さな苛立ちが口論になる。中国語ではたいてい、先に物を片付け、責任は後で話す。",
        },
      },
      {
        zh: "啊对不起，我马上收走。",
        en: "Sorry — I'll clear it right away.",
        ja: "あ、ごめん、すぐ片付ける。",
        ok: true,
        note: {
          en: "Acknowledge, then act. What they want is usually the desk back, not your confession.",
          zh: "承认 + 行动，是最稳的回应。对方要的往往不是你认错，而是东西被挪走。",
          ja: "認めてから、動く。相手が欲しいのはたいてい、机が空くことで、あなたの謝罪ではない。",
        },
      },
      {
        zh: "放一下怎么了？",
        en: "What's the big deal? It's only for a bit.",
        ja: "ちょっと置いたくらいで何？",
        ok: false,
        note: {
          en: "Treating their request as a provocation. In Chinese this line reads almost like a challenge.",
          zh: "把对方的诉求当成挑衅，矛盾会直接升温。这句在中文里几乎是下战书。",
          ja: "相手の要望を挑発として受け取っている。中国語ではこの一言が、ほぼ喧嘩を売る響きになる。",
        },
      },
    ],
  },
  {
    id: "supervisor",
    label: {
      en: "Scene 2 · Your supervisor",
      zh: "情景二 · 老师问进度",
      ja: "シーン2 · 先生に進捗を聞かれる",
    },
    line: {
      zh: "这个报告，你什么时候能给我？",
      en: "When can you get me that report?",
      ja: "この報告書、いつもらえますか？",
    },
    options: [
      {
        zh: "我尽快。",
        en: "As soon as I can.",
        ja: "できるだけ早く。",
        ok: false,
        note: {
          en: "「尽快」 in Chinese often reads as “no plan”. A supervisor hears a question mark, not a promise.",
          zh: "“尽快”常被理解成没有计划。老师听到这句，心里会打个问号。",
          ja: "「尽快」は中国語では「計画なし」と読まれがち。先生には約束ではなく、疑問符に聞こえる。",
        },
      },
      {
        zh: "这周五之前给您，可以吗？",
        en: "Before Friday — would that work?",
        ja: "今週の金曜までにお渡しします、よろしいですか？",
        ok: true,
        note: {
          en: "A concrete date plus a check-in question: responsible, and it leaves you room.",
          zh: "给出具体时间，再加一句商量，既显负责又留有余地。",
          ja: "具体的な日付に、確認の一言を添える。責任感があり、しかも余地が残る。",
        },
      },
      {
        zh: "不知道，看情况吧。",
        en: "Not sure — depends how it goes.",
        ja: "わからない、状況次第です。",
        ok: false,
        note: {
          en: "Sounds like dodging. Even if you're unsure, name a date you can actually hold.",
          zh: "听起来像在推脱。哪怕真不确定，也先说一个自己能保证的时间。",
          ja: "逃げているように聞こえる。本当に不確かでも、守れる日付を一つ挙げよう。",
        },
      },
    ],
  },
  {
    id: "goodbye",
    label: {
      en: "Scene 3 · Saying goodbye",
      zh: "情景三 · 朋友道别时",
      ja: "シーン3 · 友人との別れ際",
    },
    line: {
      zh: "改天一起吃饭啊！",
      en: "Let's grab a meal one of these days!",
      ja: "今度一緒にご飯でも行こうよ！",
    },
    options: [
      {
        zh: "好啊，那什么时候？",
        en: "Sure — when?",
        ja: "いいね、いつにする？",
        ok: false,
        note: {
          en: "Too literal. It's usually just politeness, and pinning down a date embarrasses both of you.",
          zh: "太较真了。对方多半只是客套，追问具体时间会让两个人都尴尬。",
          ja: "真に受けすぎ。たいていは社交辞令で、日付を詰めると二人とも気まずくなる。",
        },
      },
      {
        zh: "好啊，你先忙，有空叫我。",
        en: "Sure — whenever you're free, just call me.",
        ja: "いいね、まずは忙しくしてて。暇になったら呼んで。",
        ok: true,
        note: {
          en: "You accept the warmth without demanding a date, and don't close the door. The most natural reply in Chinese.",
          zh: "接住客套，不追问，也不把门关死。这是中文里最自然的回法。",
          ja: "社交辞令をそのまま受け止め、日付を求めず、ドアも閉めない。中国語で最も自然な返し。",
        },
      },
      {
        zh: "你是不是其实不想见我？",
        en: "Do you actually not want to see me?",
        ja: "本当は、僕に会いたくないんじゃない？",
        ok: false,
        note: {
          en: "Reading a promise into a greeting is one of the most common misreadings learners make.",
          zh: "把寒暄当成承诺，是留学生最常见的误读之一。",
          ja: "挨拶を約束と読み違えるのは、学習者に最も多い誤解の一つ。",
        },
      },
    ],
  },
  {
    /* 第四、五题是为了凑满"五轮"补写的：前三个情景走不完整一轮。
       选题对准两处留学生最常翻车的地方——被夸时怎么推让，
       打工时怎么既答应又不把活全揽下来。 */
    id: "praise",
    label: { en: "Scene 4 · A compliment", zh: "情景四 · 被人夸中文", ja: "シーン4 · 褒められる" },
    line: {
      zh: "你中文说得真好啊！",
      en: "Your Chinese is really good!",
      ja: "中国語、すごく上手だね！",
    },
    options: [
      {
        zh: "哪里哪里，还差得远呢。",
        en: "Not at all — still a long way to go.",
        ja: "いえいえ、まだまだです。",
        ok: true,
        note: {
          en: "The expected move is to deflect first. 「哪里哪里」 isn't false modesty — it lets the other person give the compliment without having to defend it.",
          zh: "中文里先要推一下。「哪里哪里」不是虚伪，是把赞美接住、又不让对方觉得尴尬的方式。",
          ja: "まず謙遜するのが自然な流れ。「哪里哪里」は偽りの謙遜ではなく、相手に気を使わせずに褒め言葉を受け取る型です。",
        },
      },
      {
        zh: "是吗？我也觉得。",
        en: "Really? I think so too.",
        ja: "そう？自分でもそう思う。",
        ok: false,
        note: {
          en: "Agreeing outright reads as boastful. The compliment was social glue, not an evaluation.",
          zh: "直接认同会显得自满。对方这句更多是社交润滑，不是在给你打分。",
          ja: "そのまま同意すると自慢に聞こえる。この褒め言葉は評価ではなく、場をつなぐ挨拶です。",
        },
      },
      {
        zh: "那你学学看，很难的。",
        en: "You should try it — it's hard.",
        ja: "君もやってみてよ、難しいんだから。",
        ok: false,
        note: {
          en: "Turns a compliment into a challenge. Now the other person has to defend themselves.",
          zh: "把赞美变成了挑战，对方得替自己辩解。",
          ja: "褒め言葉を挑発に変えてしまう。相手が言い訳をしなければならなくなります。",
        },
      },
    ],
  },
  {
    id: "overtime",
    label: { en: "Scene 5 · Your part-time boss", zh: "情景五 · 兼职老板问你", ja: "シーン5 · バイト先の店長" },
    line: {
      zh: "这周末能不能来加个班？",
      en: "Could you come in this weekend?",
      ja: "今週末、出てもらえる？",
    },
    options: [
      {
        zh: "行，不过周六我只有半天，可以吗？",
        en: "Sure — but I've only got half a day on Saturday. Would that work?",
        ja: "大丈夫です。ただ土曜は半日しか空いていません。それでもいいですか？",
        ok: true,
        note: {
          en: "Yes first, then the limit. The boss hears 「行」 before the condition, so it doesn't sound like a refusal.",
          zh: "先答应，再给条件。老板先听到的是「行」，后面的限制就不像拒绝。",
          ja: "まず引き受け、そのあと条件を出す。店長は「行」を先に聞くので、条件が断りに聞こえません。",
        },
      },
      {
        zh: "看情况吧。",
        en: "Depends how it goes.",
        ja: "状況次第です。",
        ok: false,
        note: {
          en: "In a work chat this reads as “probably no”. You lose the shift and earn no goodwill.",
          zh: "含糊。在工作群里这句约等于「不去」，班没加成，人情也没落下。",
          ja: "曖昧。仕事のチャットでは「たぶん無理」と読まれ、シフトも人情も失います。",
        },
      },
      {
        zh: "我周末很忙的，你找别人吧。",
        en: "I'm busy this weekend — ask someone else.",
        ja: "週末は忙しいので、他の人に頼んでください。",
        ok: false,
        note: {
          en: "Saying no is fine; handing it back does the damage. Refuse the shift, not the person.",
          zh: "拒绝本身没问题，问题在把球直接扔回去。拒绝的是班，不是人。",
          ja: "断ること自体は悪くない。問題は相手に押し返す言い方。断るのはシフトであって、人ではありません。",
        },
      },
    ],
  },
];

/* 供 i18n.js 统计"哪些教学语言可用" */
const ALL_ITEMS = [...CORPUS, ...DECODE, ...WORDS, ...ROLEPLAY];

/* 场景解码的候选池
   语料库排在前面：同义词条时优先用真实对话（带上文），手写条目只兜底
   语料里没有的说法（客气 / 差不多 / 麻烦…），继续由 DECODE 提供 */
const DECODE_ALL = [...CORPUS, ...DECODE];

