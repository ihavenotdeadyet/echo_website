# Echo · 弦外之音 — 前端项目（多文件版）

面向在华留学生的中文潜台词解码器：解码对话 / 词卡 / 角色扮演 / 我的词库四个板块。
界面支持中文和英文，讲解支持英文、中文、日文，两种语言分开设置。

**怎么运行：双击 `index.html` 即可。** 无需安装任何东西、无需联网、无需本地服务器。

## 目录结构

```
echo/
├── index.html          页面结构（只管"有什么"，不管"长什么样、怎么动"）
├── css/
│   └── main.css        全部样式（配色变量、版式、响应式）
├── js/
│   ├── data.js         语料与教学内容（153 条，含中英字段与讲解）
│   ├── roleplay.js     角色扮演剧本（8 个场景 × 3 轮）
│   ├── i18n.js         界面文案（中/英两包）+ 取词函数 + 语言偏好存取
│   ├── engine.js       本地解码推断（查表、多候选筛选、词卡选词）
│   └── app.js          渲染与交互逻辑（路由、会话、追问、词库、设置）
├── serve.py            零依赖本地开发服务器（禁用缓存、可选局域网访问）
└── assets/
    ├── logo/           待放：favicon.ico、logo.svg（各有「放置说明.txt」）
    ├── images/         待放：og 分享封面、内容配图
    └── fonts/          待放：Noto Serif SC woff2 字体
```

## 日常改什么，去哪个文件

| 想做的事 | 改哪里 |
|---|---|
| 调颜色、间距、字号 | `css/main.css` 顶部的 `:root` 变量区（改一处全站生效） |
| 改按钮文字、标题、提示语 | `js/i18n.js`（注意中英两个语言包都要成对改） |
| 加词条、加语料、改例句 | `js/data.js` |
| 改角色扮演的剧本与选项 | `js/roleplay.js` |
| 改解码规则、匹配与置信度 | `js/engine.js` |
| 改交互行为、页面逻辑 | `js/app.js` |
| 换页面结构（加板块/区块） | `index.html` |

## 三条约定（改动前必读）

1. **脚本顺序不能换。** `index.html` 底部按 `data.js → roleplay.js → i18n.js → engine.js → app.js` 依序加载，五个文件共用全局作用域：后面的文件直接使用前面定义的全局常量。谁挪动顺序谁负责全站回归。
2. **保持双击可用。** 项目刻意不用 ES Module 和 fetch 加载 JSON，就是为了 `file://` 直接打开也能完整工作。引入模块化之前，先确认团队已改用本地服务器开发。
3. **新语言这样加**：界面语言在 `js/i18n.js` 的 `UI` 里复制一个语言包整体翻译，再加进 `UI_LANGS`；讲解语言加进 `LANGS`，教学内容按 `js/data.js` 顶部注释的格式补 `content` 字段。

## 待放置资源清单

| 资源 | 放到哪 | 放好后 |
|---|---|---|
| `favicon.ico` | `assets/logo/` | 自动生效 |
| `logo.svg`（或 png） | `assets/logo/` | 按 index.html hero 区注释加一行 `<img>` |
| `og-cover.png` 1200×630 | `assets/images/` | 取消 index.html 里 og 注释 |
| `NotoSerifSC-Regular.woff2` / `-SemiBold.woff2` | `assets/fonts/` | 取消 main.css 末尾 @font-face 注释 |

## 本地开发与演示

双击打开够用时不需要这一步。但**要判断"放到真网站上会不会变形"，必须用 HTTP 打开**——
`file://` 与 `http://` 在路径、缓存、字体加载上并不等价。

项目自带一个零依赖的开发服务器 `serve.py`（只用到 Python 标准库）：

```bash
cd echo
python serve.py              # 本机预览  http://127.0.0.1:8080/
python serve.py 8081         # 换端口
python serve.py 8080 --lan   # 局域网可访问，启动后打印内网地址
```

`--lan` 会用 `0.0.0.0` 监听，同一个校园网 / 同一个 Wi-Fi 的手机、同学的电脑
可以直接打开 `http://你的内网IP:8080/`。首次运行 Windows 会弹防火墙提示，勾「专用网络」放行。

服务器不发缓存头（`Cache-Control: no-store`），改了 css/js 刷新即见，
不会出现"明明改了代码、页面还是旧的"。

## 后端（可选）：`/api/decode`、`/api/score`、`/api/context`

通过 http(s) 打开、在线且没有开启「离线演示」时，前端会请求同源后端；任何失败、超时（15 秒）、
离线演示或双击 `file://` 打开时，静默回落本地实现，页面不白屏。

### 解码 `POST /api/decode`

命中本地语料和语料外句子都会请求后端：

```
请求  { "text": "对方发来的那句话", "scene": "宿舍", "relation": "同宿舍室友",
        "who": "室友", "targetSpeaker": "other", "refs": ["引用内容"], "lang": "en" }
成功  { "字面": "...", "意图": "...", "情绪": "...", "替代": "...",
        "场景": "宿舍", "关系": "同宿舍室友", "对象": "室友", "置信度": 0.72, "说明": "..." }
```

- 前四项必填，后五个可选字段缺了前端隐藏对应位置。
- 命中语料：三层与「可以这样回」优先用后端返回，场景/关系/置信度仍用本地语料。
- 语料外句子：后端返回可用结果时出结果卡，原句当标题，场景、关系、对象、置信度、说明
  取后端字段，保留存词和练习入口；后端不可用时回到原来的提示气泡。
- 追问答案（`scene / relation / who`）、引用上下文（`refs`）和讲解语言（`lang`）都会随请求发给后端。
- `targetSpeaker` 与 `/api/context` 同义（`self` / `other`）：追问里答过「我说 / 对方说」就发答案，
  没问到时用命中语料的 `targetSpeaker` 兜底（缺省 `self`）；语料外句子没有追问，不带这个字段。
- 结果卡右上角的百分比按来源分别标注：命中语料是「语料匹配度」（本地计算），
  语料外句子是「模型置信度」（后端 `置信度`）。
- 结果存进消息的 `ai` 字段，重开会话或切换语言直接复用，不重复请求。

### 复习打分 `POST /api/score`

`EchoEngine.gradeReply()` 请求 `{ word, userText, context, references, needWord, lang }`，
成功返回 `{ score, usedWord, comment, recommended }`，复习卡显示分数、点评与推荐回复；
失败时回落本地规则打分。

### 缺语境生成 `POST /api/context`

`EchoEngine.generateContext()` 请求 `{ word, zh, scene, relation, targetSpeaker, lang }`，
成功返回 `{ lead, line }`；失败时回落本地模板生成。同一个词的语境在本轮内只请求一次。

### 其它

- 本地联调想指到别的地址时，在页面里设置 `window.ECHO_API_BASE = "http://..."`；
  留空则用同源 `/api`。联调脚本：`shots/probe/mockproxy.py`（模拟三个接口）、
  `shots/probe/devproxy.py`（经 ssh 转发真实后端）。
- 服务器上：nginx 把 `/api/` 反代到 `127.0.0.1:3000`，后端为 pm2 托管的
  Express 服务（`/home/admin/echo-backend/server.js`），密钥只放在服务器环境变量里。
- 接口字段与约定详见工作区根 `Echo-后端接口说明-20261221.md`。

### 更新线上前端

线上站点目录是 `/var/www/echo`（nginx root）。有写权限后在工作区根执行：

```bash
tar czf - -C echo index.html css js assets | ssh echo "tar xzf - -C /var/www/echo"
```

上传后在浏览器打开 `http://39.107.14.149/`，确认页面里的结果卡「依据」一行显示
`live model`（中文界面为「模型」），即前后端已连通。

