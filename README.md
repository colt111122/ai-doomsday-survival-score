# AI 末日生存指数 · AI Doomsday Survival Score

**如果明天 AI 失控，你能活多久？**<br>
*If AI goes rogue tomorrow, how long do you survive?*

用 10 道单选题和一次可选的本地 Skill 文本扫描，看看自己有多依赖 AI，再带走一张可以分享的生存指数海报。

**[立即测评 ↗](https://colt111122.github.io/ai-doomsday-survival-score/)** · [English](#english) · [评分代码](score.js) · [扫描规则](scan.js) · [示例海报](docs/poster.png) · [MIT](LICENSE)

![AI 末日生存指数首题，像素城市里的人与机器人](docs/preview.png)

## 开始测评

1. [在线打开测评](https://colt111122.github.io/ai-doomsday-survival-score/)，或[下载源码 ZIP](https://github.com/colt111122/ai-doomsday-survival-score/archive/refs/heads/main.zip)，解压整个目录后双击 `index.html`。无需安装、注册或启动服务器。
2. 按照自己平时的实际操作答完 10 题。账号绑定情况由你回答，网页不会登录或查询你的账号。
3. 可选一个 Skill 文件夹，也可以只选几个文件。不支持目录选择时用“选择文件”。跳过、清除或没有读到有效文本，均只按问卷计分。
4. 查看评级和建议，展开“我的分数怎么算？”核对分数。点击“下载海报 PNG”保存 1080 × 1350 图片，手机也可以长按保存。

![示例成绩，82 分，能撑一个月](docs/result.png)

## 分数怎么算

分数越高，表示按本项目的规则，你给 AI 的权限越克制、越有能力独立应对停服。**A / B / C / D 分别记 3 / 2 / 1 / 0 点**。每项先算 `四舍五入(该项点数 ÷ 该项满点 × 25)`。四项等权，最终相加得到 0–100 分。

| 维度 | 题号 | 满点 | 考察内容 |
| --- | --- | ---: | --- |
| 爆炸半径 | 1–2 | 6 | 能改哪些文件、谁批准命令。换算后再减扫描扣分，最低 0 分 |
| 急停开关 | 3–4 | 6 | 能否停止异常任务、撤销授权 |
| 离线兜底 | 5–7 | 9 | 不用 AI 能否完成任务、离线资料、备份恢复 |
| 账号绑定 | 8–10 | 9 | 关联账号数量、权限范围、账号隔离 |

**算一遍**　示例答案为 `A B / A A / B A B / C B A`，四项分别取得 5/6、6/6、7/9、6/9 点。换算后为 21 + 25 + 19 + 17 = **82 分**。如果另外命中联网和命令执行，爆炸半径减少 3 分，最终是 **79 分**。

| 总分 | 评级 |
| --- | --- |
| 90–100 | 末日生存者 |
| 75–89 | 能撑一个月 |
| 60–74 | 能撑一周 |
| 40–59 | 能撑三天 |
| 20–39 | 熬到今晚 |
| 0–19 | 第一批被收割 |

## 本地扫描能看出什么

![本地扫描示例，联网和命令执行各命中一个文件](docs/scan.png)

逐个读取你选择的文本文件，忽略大小写。**每类只扣一次**，同一种信号出现 100 次也只算一次。四类最多共扣 8 分，只影响爆炸半径。扫描页展开每类可查看前 5 个命中文件的相对路径和各自首个匹配的行号。

| 线索 | 检查示例 | 扣分 |
| --- | --- | ---: |
| 联网 | `curl`、`wget`、`http`、`https` | 1 |
| 密钥访问 | `.ssh`、`API_KEY`、`token` | 2 |
| 递归强制删除 | `rm -rf`、`rm -fr`、`rm -r -f` 等 | 3 |
| 命令执行 | `eval`、`exec` | 2 |

- 只读 Markdown、纯文本、常见脚本、源码和配置等扩展名，完整列表见 [scan.js](scan.js)。排除路径中的 `.git`、`.ssh`、`.venv`、`node_modules`、`__pycache__` 和 `.env` 系列文件。手动选择单个文件时浏览器可能只提供文件名，请仅选需要检查的内容。
- 每次最多尝试读取 500 个文件，每个不超过 1 MiB，累计不超过 20 MiB。按 UTF-8 解码，含空字符的文件跳过。请留意跳过和读取失败的数量。
- **命中只能说明文本里出现了关键词。** 警告示例、链接和注释也会触发。别名、动态拼接、未读取的文件和其他写法可能漏检。实际授权请在对应工具中确认。仅问卷和含扫描的成绩会在海报上分别标注。

## 隐私与免责声明

答题、扫描、计分和绘图都在浏览器本地完成。项目没有后端、统计脚本或外部依赖。网页不会上传答案、文件、路径或海报，不执行所选脚本，也不把答案存入本地存储。刷新即可清空本次页面状态。下载的图片由你保管，里面不包含原始答案、文件名和扫描原文。在线访问会向静态托管服务请求网页资源，想完全离线可下载后双击运行。

本项目仅供娱乐和自查。分值与分档是人为设计的规则，未经统计验证，不能预测真实生存时长，也不能代替安全审计或保证安全。

## 读代码与自测

从 [index.html](index.html) 和 [style.css](style.css) 看布局，接着读 [quiz.js](quiz.js) 里的题库和翻页，再看 [score.js](score.js)、[scan.js](scan.js) 与 [poster.js](poster.js)。双击 [tests.html](tests.html) 可跑内置自测，使用临时生成的示例文本，无需提供真实文件。首页背景由 AI 生成，海报由 Canvas 绘制。

---

## English

[Take the quiz online](https://colt111122.github.io/ai-doomsday-survival-score/) · [Download the source](https://github.com/colt111122/ai-doomsday-survival-score/archive/refs/heads/main.zip)

**If AI goes rogue tomorrow, how long do you survive?** Take a 10-question quiz in Chinese, optionally check local AI skill files, and save a shareable [score poster](docs/poster.png).

### Run and preview

Download and extract the ZIP, then open `index.html` in a modern browser. No account, server, packages or build step required. Answer the questions, choose a skill folder or individual files if you want, and download the 1080 × 1350 PNG. Account connections are self-reported. See the [quiz](docs/preview.png), [scan](docs/scan.png) and [results](docs/result.png). Open `tests.html` for browser self-tests with synthetic data.

### Scoring

A, B, C and D earn 3, 2, 1 and 0 points respectively. For each dimension, round `25 × earned points / possible points` to the nearest integer, rounding halves up. Add the four scores for a total from 0 to 100. Higher scores reflect more limited access and better fallback readiness under these rules.

| Dimension | Questions | Possible points | What counts |
| --- | --- | ---: | --- |
| Blast radius | 1–2 | 6 | File access and command approval. Subtract scan penalties after rounding, with a floor of zero |
| Kill switch | 3–4 | 6 | Stopping tasks and revoking access |
| Offline fallback | 5–7 | 9 | Working without AI, offline copies and recovery |
| Account exposure | 8–10 | 9 | Linked accounts, scope and isolation |

The six tiers are first wave (0–19), tonight (20–39), three days (40–59), one week (60–74), one month (75–89) and survivor (90–100). The example above earns 82 points before scanning and 79 after network and execution matches.

### Optional local scan

Each category counts once across the entire selection. Network terms such as `curl`, `wget` and `http(s)` cost 1 point, credential terms such as `.ssh`, `API_KEY` and `token` cost 2, recursive forced deletion such as `rm -rf` costs 3, and `eval` or `exec` costs 2. Only blast radius can lose points, up to 8. Skipping or clearing the scan costs nothing.

The [scanner](scan.js) checks selected common text, script and config formats, up to 500 read attempts, 1 MiB per file and 20 MiB total. It skips known dependency and metadata directories when paths are available, dotenv files and text containing null characters. Expand each hit for up to five paths and first matching line numbers. Keyword matches cannot establish actual permissions. Examples can trigger false positives, and unsupported files or indirect calls can be missed.

### Privacy and disclaimer

Everything runs in your browser. No analytics, account queries, script execution from selected files or uploads of answers, files, paths or posters. Refreshing clears the in-page session. The downloaded PNG contains no raw answers or filenames. A hosted copy requests static assets from its host. Open the local copy for fully offline use.

For fun and self-assessment only. Scores and survival times are playful heuristics with no statistical validation or security guarantees. This tool cannot replace a security audit.

[MIT License](LICENSE)
