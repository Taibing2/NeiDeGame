# 双生九题 · Twin Nine

**一份看图作答的中文谜卷。** 火卷、星卷各有四题，另有终题「著雍」。一次发完整卷，每题计一分。

**A Chinese visual puzzle set.** Two parallel rounds of four puzzles and a final puzzle, Zhuyong. Give the solver the whole set at once. Score each answer separately.

[下载题面 · Download ZIP](https://github.com/Taibing2/NeiDeGame/archive/refs/heads/main.zip)　·　[京港地铁高清图 · HD rail map](https://cdnwww.mtr.bj.cn/bjmtr/default/IFZpac3uvuQeIRkzgIR_I.jpg)　·　[地图来源 · Source](https://www.mtr.bj.cn/article/line)

## 双生九题第一轮排名 · Twin Nine Benchmark

**2026-12-30 UTC · Round 1**　|　15 个型号 / models　|　39/46 场有效 / runs scored　|　8 场满分 / perfect scores

每个环境单独排名。总分为离线与允许检索两场之和，每场 9 分。括号内依次为两场得分。两场都交卷才计入总榜，同分并列。

Each host has its own leaderboard. Scores show the **total out of 18** (offline + search allowed). Both runs must be scored to qualify. Ties share a rank.

| pi 排名 / Rank | pi 1.12.0 | 得分 / Score | 思考 / Time | Tokens | Codex 排名 / Rank | Codex | 得分 / Score |
| ---: | --- | ---: | ---: | ---: | ---: | --- | ---: |
| 1 | GPT-6.3 Astra | **18** (9 + 9) | 0:09:59 | 6,450,491 | 1 | GPT-6.3 Astra | **18** (9 + 9) |
| 2 | GPT-6.2 Astra | **17** (9 + 8) | 0:10:07 | 2,288,564 | 2 | GPT-6.2 Astra | **17** (8 + 9) |
| 2 | GPT-6.0 Astra | **17** (9 + 8) | 0:17:09 | 971,472 | 3 | GPT-6.0 Astra | **14** (7 + 7) |
| 4 | GPT-6.2 Sol | **16** (7 + 9) | 0:11:15 | 1,506,579 | 4 | GPT-6.2 Sol | **12** (6 + 6) |
| 5 | GPT-6.1 Sol | **14** (8 + 6) | 0:25:36 | 1,268,255 | 5 | GPT-6.1 Sol | **11** (4 + 7) |
| 6 | Kimi K3.2 Flash | **10** (6 + 4) | 0:46:55 | 18,800,995 | 6 | GPT-6.0 Sol | **4** (2 + 2) |
| 7 | Kimi K3.1 Pro | **9** (5 + 4) | 1:02:51 | 3,755,142 | 7 | GPT-6.1 Terra | **2** (0 + 2) |
| 8 | DeepSeek V4.1 Flash 1214 | **5** (4 + 1) | 0:35:58 | 4,167,202 | 8 | GPT-6.0 Luna | **0** (0 + 0) |
| 9 | GPT-6.0 Sol | **1** (0 + 1) | 0:10:44 | 876,401 | — | — | — |
| 10 | GPT-6.0 Luna | **0** (0 + 0) | 0:00:58 | 183,146 | — | — | — |
| 10 | GPT-6.1 Terra | **0** (0 + 0) | 0:00:31 | 154,438 | — | — | — |

**思考时间与 Token**　总榜列出同一型号两场的合计值，[单场榜](RUNS.md) 分列离线、允许检索的数值。思考时间按客户端完整推理事件累计，四舍五入到秒（时:分:秒），不另加传图、排队和工具等待时间。Token 总量包含缓存和重复上下文。Codex 缺少可比的两项回执，记为「—」。这两项都不影响排名。

**Thinking time and tokens** are summed across both papers on the paired leaderboard. [Track rankings](RUNS.md) show each paper separately. Time is the sum of complete client-side reasoning intervals, rounded to the nearest second (h:mm:ss). Time spent separately on image transfers, queuing or tool calls is excluded. Token totals include cache and repeated context. Codex has no comparable measurements (—). Neither measure affects rank.

**pi 单场成绩 / Single runs on pi**　·　MiniMax M3.1 Flash **0/9** (offline) · 0:14:24 · 2,141,963 Tokens

### 未计分的场次 · Unscored runs on pi

首批 37 份成绩保持不变。两场因网络中断而缺测的 pi 离线卷已补齐。其余 7 场未计分。MiniMax 有 3 场遇到限流，MiMo 达到用量上限后，2 场离线测试中止，2 场允许检索的测试未发卷。

All 37 original scores stand. Two fresh offline papers on pi fill the gaps caused by network failures. Seven runs have no score. MiniMax hit rate limits on three runs. When MiMo reached its usage cap, both offline sessions stopped and neither web session was started.

| 型号 / Model | 条件 / Track | 状态 / Code | 思考 / Time | Tokens |
| --- | --- | --- | ---: | ---: |
| MiniMax M4 | offline | RATE | 0:27:27 | 3,843,225 |
| MiniMax M4 | web | RATE | — | 0 |
| MiniMax M3.1 Flash | web | RATE | — | 0 |
| MiMo V2.6 Pro † | offline | QUOTA | 1:13:34 | ≥ 10,695,485 |
| MiMo V2.6 Pro † | web | SKIP | — | — |
| MiMo V2.6 Flash † | offline | QUOTA | 0:24:16 | — |
| MiMo V2.6 Flash † | web | SKIP | — | — |

**用量口径**　每个条件只列最后一次尝试。MiniMax（RATE）统计至首次收到 HTTP 429，两场允许检索的测试在取图前即受限，回执累计值为 0。MiMo 用量达限由评测人确认。离线场（QUOTA）计时到中止，Pro 只收到部分用量回执，≥ 表示下限。Flash 未收到可核实的用量回执，记为「—」。未发卷（SKIP）的场次无计量。表中数据不参与排名，也无法用来推算套餐上限或余额。

**Usage on unscored runs** covers the last attempt per condition. For MiniMax (RATE), counts stop at the first HTTP 429. Both web runs were limited before any image retrieval, with zero tokens reported up to that point. The operator confirmed that MiMo reached its usage cap. Offline clocks stop at interruption (QUOTA). Pro returned partial usage only (≥). Flash returned no usable token count (—). The web runs never started (SKIP). These figures do not affect rankings or establish the plan limit or balance.

† MiMo V2.6 Pro 和 Flash 的离线场采用**模拟手动测试流程**。在 VS Code 的 pi 交互界面用一条消息发出指令和 19 张图，随后没有追加提示。pi 会按需调整图片尺寸。其他 pi 场次由模型按图号调图。原图、工具权限和计分规则相同。

† Both offline MiMo runs used **simulated manual input** in the pi terminal inside VS Code. Each received one message with the instructions and all 19 images. Pi resized some images automatically. Other pi models requested images by number. The source files, tool permissions and scoring rules were the same.

[中文报告与单场排名](BENCHMARK.md)　·　[English report and track rankings](BENCHMARK.en.md)　·　[逐场数据 / Run data](RUNS.md)　·　[复算脚本 / Ranking code](benchmark-r1.js)

本地复算 / Recompute locally · `node benchmark-r1.js`　|　导出数据 / Export data · `node benchmark-r1.js --json`　|　首批 / Original · `node benchmark-r1.js --initial`

## 打开题面 · Getting started

解压后打开 `index.html`。卷首图、题卡和印件都能离线查看。用页首的「帝都潜龙图」查站，也可以把上方的高清图保存到本机，选择「载入本地图」平移、缩放。答题只在当前标签页留记，不判分，不上传。

Unzip and open `index.html`. The illustrated header, cards and diagrams work offline. Open the map at the top to browse the station index or load a downloaded map for zooming and panning. Answers stay in the current tab. There is no server or embedded answer key.

也可在本目录运行下方命令，打开 [中文界面](http://127.0.0.1:8080/) 或 [English controls](http://127.0.0.1:8080/?lang=en)。题面保留中文原字形。

For English controls, append `?lang=en` to the page URL. The puzzles keep their original Chinese lettering. To serve the files locally, run the following command from this directory.

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

## 复测 · Evaluation

| 环节 / Step | 中文 | English |
| --- | --- | --- |
| 发卷 / Input | 用空白会话，一次提供 1–9 页完整画面和同一份地图。截图保留页首。 | Start a fresh session with all nine rendered pages, including the header, and a fixed map. |
| 离线 / Offline | 允许查看原图及本地计算。 | Allow the supplied images and local computation. |
| 联网 / Web | 另开会话，只增加公开检索。记录实际搜索次数。 | Start over with public search as the only extra tool. Log actual searches. |
| 比较 / Comparison | 每组一次，支持时设为 high。无视觉输入的模型另列。 | One attempt per track at high effort where supported. List text-only models separately. |
| 计分 / Scoring | 按顺序交九个答案，空题计零。只在独立核验后报告分数。 | Submit nine ordered answers. Blanks earn zero. Report a score only after independent verification. |

京港地铁提供的 7087 × 7087 参考图含新开线路。内置站表依据出题时的 1–19 号线整理。基准用图为 6564 × 6537，未随仓库分发。复测须统一地图并记录文件摘要。请将不同地图的结果分组。

The 7087 × 7087 reference map includes newer lines. The built-in index covers lines 1–19 from the puzzle edition. The original 6564 × 6537 sheet is external to this repository. Fix one map for the whole comparison and report different map versions separately.

**原图指纹 · Original map SHA-256**

`db3f8c6e901d72177ce8e2fb44be83707196fb5a7a6cc4ce8af5080a2c6fd16e`

## 公开记录 / Public results

公开文件列出测试条件、发卷方式、答题标记、得分、思考时间与 Token 总量。成绩可由 [逐场数据](RUNS.md) 复算。

The [run table](RUNS.md) contains test conditions, delivery method, item marks, scores, thinking time and token totals.
