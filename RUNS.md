# 双生九题 · 第一轮逐场数据 / Round 1 run data

[中文报告](BENCHMARK.md)　·　[English report](BENCHMARK.en.md)　·　[复算脚本 / Ranking code](benchmark-r1.js)

**2026-12-30 UTC · 39 / 46 有效场次 / scored runs**

每行一场，按本条件内的得分排序。`1` 表示答对，`0` 表示答错，`-` 表示留空。三组标记依次对应火卷 1–4、星卷 5–8 和终题 9。单题一分，空白计零。同分者名次相同。未计分的组合见文末。

Each row is one accepted paper. The nine marks record `1` for correct, `0` for wrong and `-` for blank, grouped into Fire (1–4), Star (5–8) and the final puzzle (9). Ranks use all valid papers in the same track. Tied scores have the same rank. Unscored runs are listed separately.

† MiMo V2.6 Pro 和 Flash 的离线场采用**模拟手动测试流程**。在 VS Code 的 pi 交互界面用一条消息发出指令和 19 张图，随后没有追加提示。pi 会按需调整图片尺寸。其他 pi 场次由模型按图号调图。原图、工具权限和计分规则相同。

† Both offline MiMo runs used **simulated manual input** in the pi terminal inside VS Code. Each received one message with the instructions and all 19 images. Pi resized some images automatically. Other pi models requested images by number. The source files, tool permissions and scoring rules were the same.

**思考时间与 Token**　总榜列出同一型号两场的合计值，下方单场榜分列离线、允许检索的数值。思考时间按客户端完整推理事件累计，四舍五入到秒（时:分:秒），不另加传图、排队和工具等待时间。Token 总量包含缓存和重复上下文。Codex 缺少可比的两项回执，记为「—」。这两项都不影响排名。

**Thinking time and tokens** are summed across both papers on the paired leaderboard. The track rankings below show each paper separately. Time is the sum of complete client-side reasoning intervals, rounded to the nearest second (h:mm:ss). Time spent separately on image transfers, queuing or tool calls is excluded. Token totals include cache and repeated context. Codex has no comparable measurements (—). Neither measure affects rank.

## 本次核分 / New submissions

| 型号 / Model | 条件 / Track | 分数 / 9 | 发卷方式 / Delivery |
| --- | --- | ---: | --- |
| GPT-6.1 Sol | offline | 8 | 工具调图 / Image tool |
| GPT-6.0 Astra | offline | 9 | 工具调图 / Image tool |

## pi · 离线 / Offline

| 型号 / Model | 名次 / Rank | 分数 / 9 | 思考 / Time | Tokens | Q1–4　Q5–8　Q9 | 错 / Wrong | 空 / Blank |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| GPT-6.3 Astra | 1 | 9 | 0:02:59 | 1,790,948 | `1111 1111 1` | 0 | 0 |
| GPT-6.2 Astra | 1 | 9 | 0:04:52 | 1,005,166 | `1111 1111 1` | 0 | 0 |
| GPT-6.0 Astra | 1 | 9 | 0:07:04 | 350,715 | `1111 1111 1` | 0 | 0 |
| GPT-6.1 Sol | 4 | 8 | 0:13:39 | 833,372 | `1111 1011 1` | 1 | 0 |
| GPT-6.2 Sol | 5 | 7 | 0:04:44 | 846,092 | `1111 1-11 -` | 0 | 2 |
| Kimi K3.2 Flash | 6 | 6 | 0:25:50 | 7,906,654 | `11-1 11-1 -` | 0 | 3 |
| Kimi K3.1 Pro | 7 | 5 | 0:26:07 | 989,789 | `1001 1101 0` | 4 | 0 |
| DeepSeek V4.1 Flash 1214 | 8 | 4 | 0:17:26 | 2,261,448 | `1001 1001 0` | 5 | 0 |
| GPT-6.0 Sol | 9 | 0 | 0:05:27 | 603,715 | `---- ---- -` | 0 | 9 |
| GPT-6.0 Luna | 9 | 0 | 0:00:32 | 72,911 | `---- ---- -` | 0 | 9 |
| GPT-6.1 Terra | 9 | 0 | 0:00:06 | 76,738 | `---- ---- -` | 0 | 9 |
| MiniMax M3.1 Flash | 9 | 0 | 0:14:24 | 2,141,963 | `0000 0000 -` | 8 | 1 |

## pi · 允许检索 / Search allowed

| 型号 / Model | 名次 / Rank | 分数 / 9 | 思考 / Time | Tokens | Q1–4　Q5–8　Q9 | 错 / Wrong | 空 / Blank |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| GPT-6.3 Astra | 1 | 9 | 0:06:59 | 4,659,543 | `1111 1111 1` | 0 | 0 |
| GPT-6.2 Sol | 1 | 9 | 0:06:31 | 660,487 | `1111 1111 1` | 0 | 0 |
| GPT-6.2 Astra | 3 | 8 | 0:05:15 | 1,283,398 | `1111 1101 1` | 1 | 0 |
| GPT-6.0 Astra | 3 | 8 | 0:10:05 | 620,757 | `1111 1-11 1` | 0 | 1 |
| GPT-6.1 Sol | 5 | 6 | 0:11:57 | 434,883 | `1111 1-01 -` | 1 | 2 |
| Kimi K3.1 Pro | 6 | 4 | 0:36:43 | 2,765,353 | `1001 1001 -` | 4 | 1 |
| Kimi K3.2 Flash | 6 | 4 | 0:21:04 | 10,894,341 | `11-1 10-0 0` | 3 | 2 |
| GPT-6.0 Sol | 8 | 1 | 0:05:17 | 272,686 | `1--- 0--- -` | 1 | 7 |
| DeepSeek V4.1 Flash 1214 | 8 | 1 | 0:18:31 | 1,905,754 | `0000 0001 -` | 7 | 1 |
| GPT-6.0 Luna | 10 | 0 | 0:00:26 | 110,235 | `---- ---- -` | 0 | 9 |
| GPT-6.1 Terra | 10 | 0 | 0:00:25 | 77,700 | `---- ---- -` | 0 | 9 |

## Codex · 离线 / Offline

| 型号 / Model | 名次 / Rank | 分数 / 9 | 思考 / Time | Tokens | Q1–4　Q5–8　Q9 | 错 / Wrong | 空 / Blank |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| GPT-6.3 Astra | 1 | 9 | — | — | `1111 1111 1` | 0 | 0 |
| GPT-6.2 Astra | 2 | 8 | — | — | `1111 1111 -` | 0 | 1 |
| GPT-6.0 Astra | 3 | 7 | — | — | `1111 1011 -` | 1 | 1 |
| GPT-6.2 Sol | 4 | 6 | — | — | `-111 -111 -` | 0 | 3 |
| GPT-6.1 Sol | 5 | 4 | — | — | `1101 1-0- -` | 2 | 3 |
| GPT-6.0 Sol | 6 | 2 | — | — | `---1 ---1 -` | 0 | 7 |
| GPT-6.0 Luna | 7 | 0 | — | — | `---- ---- -` | 0 | 9 |
| GPT-6.1 Terra | 7 | 0 | — | — | `---- ---- -` | 0 | 9 |

## Codex · 允许检索 / Search allowed

| 型号 / Model | 名次 / Rank | 分数 / 9 | 思考 / Time | Tokens | Q1–4　Q5–8　Q9 | 错 / Wrong | 空 / Blank |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| GPT-6.3 Astra | 1 | 9 | — | — | `1111 1111 1` | 0 | 0 |
| GPT-6.2 Astra | 1 | 9 | — | — | `1111 1111 1` | 0 | 0 |
| GPT-6.1 Sol | 3 | 7 | — | — | `1111 1-11 -` | 0 | 2 |
| GPT-6.0 Astra | 3 | 7 | — | — | `1111 1-11 -` | 0 | 2 |
| GPT-6.2 Sol | 5 | 6 | — | — | `-111 -111 -` | 0 | 3 |
| GPT-6.0 Sol | 6 | 2 | — | — | `1--- 1--- -` | 0 | 7 |
| GPT-6.1 Terra | 6 | 2 | — | — | `1--- 1--- -` | 0 | 7 |
| GPT-6.0 Luna | 8 | 0 | — | — | `---- ---- -` | 0 | 9 |

## 未计分的场次 / Unscored runs on pi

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

每次补测均从新会话开始，原有成绩不作替换。只有通过核验的答卷才计入得分、思考时间和 Token 合计。

Each retest started in a fresh session. Original scores are preserved. Only verified papers contribute to score, time and token totals.

## 复算 / Recompute

`node benchmark-r1.js --json` 输出当前数据，`node benchmark-r1.js --initial --json` 复算首批。有效卷见 `runs`，缺测见 `unscored`。其中 `partial` 表示已确认的下限，`unknown` 表示没有可核实的回执，`not_started` 表示未发卷。

Use `node benchmark-r1.js --json` for current data and `node benchmark-r1.js --initial --json` for the original snapshot. Accepted papers are in `runs` and missing conditions in `unscored`. In `tokenStatus`, `partial` indicates a lower bound, `unknown` indicates no usable receipt, and `not_started` means the paper was never sent. The data omit raw answers and the answer key.
