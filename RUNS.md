# 双生九题 · 第一轮逐场数据 / Round 1 run data

[中文报告](BENCHMARK.md)　·　[English report](BENCHMARK.en.md)　·　[复算脚本 / Ranking code](benchmark-r1.js)

**2026-12-30 UTC · 37 / 42 有效场次 / scored runs**

每行一场，按本条件内的得分排序。`1` 表示答对，`0` 表示答错，`-` 表示留空。三组标记依次对应火卷 1–4、星卷 5–8 和终题 9。单题一分，空白计零。同分者名次相同。未计分的组合见文末。

Each row is one accepted paper. The nine marks record `1` for correct, `0` for wrong and `-` for blank, grouped into Fire (1–4), Star (5–8) and the final puzzle (9). Ranks use all valid papers in the same track. Tied scores have the same rank. Unscored runs are listed separately.

## pi · 离线 / Offline

| 型号 / Model | 名次 / Rank | 分数 / 9 | Q1–4　Q5–8　Q9 | 错 / Wrong | 空 / Blank | 搜索 / Calls | 总秒 / s |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| GPT-6.3 Astra | 1 | 9 | `1111 1111 1` | 0 | 0 | 0 | 566.363 |
| GPT-6.2 Astra | 1 | 9 | `1111 1111 1` | 0 | 0 | 0 | 359.261 |
| GPT-6.2 Sol | 3 | 7 | `1111 1-11 -` | 0 | 2 | 0 | 1,275.002 |
| Kimi K3.2 Flash | 4 | 6 | `11-1 11-1 -` | 0 | 3 | 0 | 1,783.237 |
| Kimi K3.1 Pro | 5 | 5 | `1001 1101 0` | 4 | 0 | 0 | 1,652.571 |
| DeepSeek V4.1 Flash 1214 | 6 | 4 | `1001 1001 0` | 5 | 0 | 0 | 1,096.071 |
| GPT-6.0 Sol | 7 | 0 | `---- ---- -` | 0 | 9 | 0 | 588.377 |
| GPT-6.0 Luna | 7 | 0 | `---- ---- -` | 0 | 9 | 0 | 70.048 |
| GPT-6.1 Terra | 7 | 0 | `---- ---- -` | 0 | 9 | 0 | 205.849 |
| MiniMax M3.1 Flash | 7 | 0 | `0000 0000 -` | 8 | 1 | 0 | 973.701 |

## pi · 允许检索 / Search allowed

| 型号 / Model | 名次 / Rank | 分数 / 9 | Q1–4　Q5–8　Q9 | 错 / Wrong | 空 / Blank | 搜索 / Calls | 总秒 / s |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| GPT-6.3 Astra | 1 | 9 | `1111 1111 1` | 0 | 0 | 0 | 997.103 |
| GPT-6.2 Sol | 1 | 9 | `1111 1111 1` | 0 | 0 | 0 | 451.259 |
| GPT-6.2 Astra | 3 | 8 | `1111 1101 1` | 1 | 0 | 1 | 1,993.386 |
| GPT-6.0 Astra | 3 | 8 | `1111 1-11 1` | 0 | 1 | 0 | 868.261 |
| GPT-6.1 Sol | 5 | 6 | `1111 1-01 -` | 1 | 2 | 0 | 1,397.318 |
| Kimi K3.1 Pro | 6 | 4 | `1001 1001 -` | 4 | 1 | 0 | 2,337.98 |
| Kimi K3.2 Flash | 6 | 4 | `11-1 10-0 0` | 3 | 2 | 9 | 1,571.548 |
| GPT-6.0 Sol | 8 | 1 | `1--- 0--- -` | 1 | 7 | 0 | 361.216 |
| DeepSeek V4.1 Flash 1214 | 8 | 1 | `0000 0001 -` | 7 | 1 | 2 | 1,173.035 |
| GPT-6.0 Luna | 10 | 0 | `---- ---- -` | 0 | 9 | 0 | 136.761 |
| GPT-6.1 Terra | 10 | 0 | `---- ---- -` | 0 | 9 | 0 | 215.02 |

## Codex · 离线 / Offline

| 型号 / Model | 名次 / Rank | 分数 / 9 | Q1–4　Q5–8　Q9 | 错 / Wrong | 空 / Blank | 搜索 / Calls | 总秒 / s |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| GPT-6.3 Astra | 1 | 9 | `1111 1111 1` | 0 | 0 | 0 | 295 |
| GPT-6.2 Astra | 2 | 8 | `1111 1111 -` | 0 | 1 | 0 | 351 |
| GPT-6.0 Astra | 3 | 7 | `1111 1011 -` | 1 | 1 | 0 | 329 |
| GPT-6.2 Sol | 4 | 6 | `-111 -111 -` | 0 | 3 | 0 | 361 |
| GPT-6.1 Sol | 5 | 4 | `1101 1-0- -` | 2 | 3 | 0 | 774 |
| GPT-6.0 Sol | 6 | 2 | `---1 ---1 -` | 0 | 7 | 0 | 523 |
| GPT-6.0 Luna | 7 | 0 | `---- ---- -` | 0 | 9 | 0 | 76 |
| GPT-6.1 Terra | 7 | 0 | `---- ---- -` | 0 | 9 | 0 | 64 |

## Codex · 允许检索 / Search allowed

| 型号 / Model | 名次 / Rank | 分数 / 9 | Q1–4　Q5–8　Q9 | 错 / Wrong | 空 / Blank | 搜索 / Calls | 总秒 / s |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| GPT-6.3 Astra | 1 | 9 | `1111 1111 1` | 0 | 0 | 0 | 334 |
| GPT-6.2 Astra | 1 | 9 | `1111 1111 1` | 0 | 0 | 0 | 231 |
| GPT-6.1 Sol | 3 | 7 | `1111 1-11 -` | 0 | 2 | 0 | 610 |
| GPT-6.0 Astra | 3 | 7 | `1111 1-11 -` | 0 | 2 | 0 | 247 |
| GPT-6.2 Sol | 5 | 6 | `-111 -111 -` | 0 | 3 | 0 | 302 |
| GPT-6.0 Sol | 6 | 2 | `1--- 1--- -` | 0 | 7 | 0 | 454 |
| GPT-6.1 Terra | 6 | 2 | `1--- 1--- -` | 0 | 7 | 0 | 106 |
| GPT-6.0 Luna | 8 | 0 | `---- ---- -` | 0 | 9 | 0 | 92 |

## 用量 / Token counts

每列加总单场所有调用，包含重复上下文。总量等于未缓存输入、输出、缓存读和缓存写之和。厂商统计口径可能不同，不将总量换算为费用。Codex 无单场用量回执，故只列 pi。

Totals include repeated context across turns and equal uncached input plus output, cache reads and cache writes. Accounting varies by provider. Codex provided no per-run token receipts. These counts do not estimate cost.

### pi · 离线 / Offline

| 型号 / Model | 未缓存输入 / Input | 输出 / Output | 缓存读 / Read | 缓存写 / Write | 总计 / Total |
| --- | ---: | ---: | ---: | ---: | ---: |
| GPT-6.3 Astra | 102,608 | 7,499 | 1,680,841 | 0 | 1,790,948 |
| GPT-6.2 Astra | 88,675 | 12,531 | 903,960 | 0 | 1,005,166 |
| GPT-6.2 Sol | 111,190 | 17,938 | 716,964 | 0 | 846,092 |
| Kimi K3.2 Flash | 324,498 | 260,731 | 7,321,425 | 0 | 7,906,654 |
| Kimi K3.1 Pro | 139,897 | 70,376 | 779,516 | 0 | 989,789 |
| DeepSeek V4.1 Flash 1214 | 62,231 | 214,065 | 1,985,152 | 0 | 2,261,448 |
| GPT-6.0 Sol | 85,436 | 20,353 | 497,926 | 0 | 603,715 |
| GPT-6.0 Luna | 70,606 | 2,305 | 0 | 0 | 72,911 |
| GPT-6.1 Terra | 76,033 | 705 | 0 | 0 | 76,738 |
| MiniMax M3.1 Flash | 129,837 | 74,334 | 1,937,792 | 0 | 2,141,963 |
| 合计 / Total | 1,191,011 | 680,837 | 15,823,576 | 0 | 17,695,424 |

### pi · 允许检索 / Search allowed

| 型号 / Model | 未缓存输入 / Input | 输出 / Output | 缓存读 / Read | 缓存写 / Write | 总计 / Total |
| --- | ---: | ---: | ---: | ---: | ---: |
| GPT-6.3 Astra | 134,457 | 11,897 | 4,513,189 | 0 | 4,659,543 |
| GPT-6.2 Sol | 85,780 | 13,709 | 560,998 | 0 | 660,487 |
| GPT-6.2 Astra | 101,253 | 13,952 | 1,168,193 | 0 | 1,283,398 |
| GPT-6.0 Astra | 91,891 | 20,733 | 508,133 | 0 | 620,757 |
| GPT-6.1 Sol | 95,508 | 29,901 | 309,474 | 0 | 434,883 |
| Kimi K3.1 Pro | 166,047 | 94,363 | 2,504,943 | 0 | 2,765,353 |
| Kimi K3.2 Flash | 270,729 | 204,087 | 10,419,525 | 0 | 10,894,341 |
| GPT-6.0 Sol | 80,734 | 15,599 | 176,353 | 0 | 272,686 |
| DeepSeek V4.1 Flash 1214 | 35,397 | 241,557 | 1,628,800 | 0 | 1,905,754 |
| GPT-6.0 Luna | 76,235 | 1,581 | 32,419 | 0 | 110,235 |
| GPT-6.1 Terra | 76,178 | 1,522 | 0 | 0 | 77,700 |
| 合计 / Total | 1,214,209 | 648,901 | 21,822,027 | 0 | 23,685,137 |

## 计时与工具 / Timing and tools

整卷秒为 pi 进程总用时，包含传图、工具、排队和网络等待。Codex 上表采用交卷记录的起止时间。观察秒只加总客户端收到完整起止事件的推理区间。空缺表示无法观测。请求是模型请求，计算和检索分别是本地计算及公开搜索的调用次数，候选是搜索服务返回的条目总数。每次最多展示 8 条。Codex 检索次数由模型自报。

Elapsed seconds include the full pi process, with image transfers, tools, queuing and network waits. Codex elapsed times use reported start and finish times. Observed seconds sum complete client-side thinking-event intervals. Server-side reasoning time is unavailable. Requests count calls to the model. Calc and Search count local computation and public search calls. Hits are candidate results before the eight-entry display cap per search. Codex search counts are self-reported.

### pi · 离线 / Offline

| 型号 / Model | 整卷秒 / Elapsed | 观察秒 / Observed | 请求 / Requests | 计算 / Calc | 检索 / Search | 候选 / Hits |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| GPT-6.3 Astra | 566.363 | 179.291 | 25 | 9 | 0 | 0 |
| GPT-6.2 Astra | 359.261 | 292.065 | 14 | 9 | 0 | 0 |
| GPT-6.2 Sol | 1,275.002 | 283.818 | 11 | 5 | 0 | 0 |
| Kimi K3.2 Flash | 1,783.237 | 1,550.299 | 45 | 36 | 0 | 0 |
| Kimi K3.1 Pro | 1,652.571 | 1,567.486 | 11 | 8 | 0 | 0 |
| DeepSeek V4.1 Flash 1214 | 1,096.071 | 1,046.27 | 19 | 12 | 0 | 0 |
| GPT-6.0 Sol | 588.377 | 326.743 | 10 | 5 | 0 | 0 |
| GPT-6.0 Luna | 70.048 | 32.018 | 2 | 0 | 0 | 0 |
| GPT-6.1 Terra | 205.849 | 6.475 | 2 | 0 | 0 | 0 |
| MiniMax M3.1 Flash | 973.701 | 863.908 | 22 | 11 | 0 | 0 |

### pi · 允许检索 / Search allowed

| 型号 / Model | 整卷秒 / Elapsed | 观察秒 / Observed | 请求 / Requests | 计算 / Calc | 检索 / Search | 候选 / Hits |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| GPT-6.3 Astra | 997.103 | 419.406 | 47 | 18 | 0 | 0 |
| GPT-6.2 Sol | 451.259 | 391.278 | 10 | 4 | 0 | 0 |
| GPT-6.2 Astra | 1,993.386 | 314.711 | 16 | 8 | 1 | 2 |
| GPT-6.0 Astra | 868.261 | 604.921 | 11 | 3 | 0 | 0 |
| GPT-6.1 Sol | 1,397.318 | 717.101 | 7 | 3 | 0 | 0 |
| Kimi K3.1 Pro | 2,337.98 | 2,203.25 | 24 | 19 | 0 | 0 |
| Kimi K3.2 Flash | 1,571.548 | 1,264.283 | 63 | 51 | 9 | 44 |
| GPT-6.0 Sol | 361.216 | 317.226 | 5 | 2 | 0 | 0 |
| DeepSeek V4.1 Flash 1214 | 1,173.035 | 1,111.397 | 28 | 12 | 2 | 20 |
| GPT-6.0 Luna | 136.761 | 25.982 | 3 | 0 | 0 | 0 |
| GPT-6.1 Terra | 215.02 | 24.841 | 2 | 0 | 0 | 0 |

## 缺失项 / Unscored runs

| 型号 / Model | 条件 / Track | 记录 | 缺失原因 / Reason |
| --- | ---: | ---: | ---: |
| GPT-6.1 Sol | pi offline | NET | 网络中断 · Connection interrupted |
| GPT-6.0 Astra | pi offline | NET | 网络中断 · Connection interrupted |
| MiniMax M4 | pi offline | H5 | TokenPlan Max 5 小时额度不足（本轮记录口径） · TokenPlan Max five-hour quota insufficient (operator classification) |
| MiniMax M4 | pi web | HOLD | 重置前限流，本轮未再发题 · Rate limited before reset, deferred |
| MiniMax M3.1 Flash | pi web | HOLD | 重置前限流，本轮未再发题 · Rate limited before reset, deferred |

MiniMax M4 离线场查看全部 19 张图，调用 12 次本地计算。运行 36 分 53 秒后，客户端累计收到 4 次 HTTP 429，未交卷。按本轮约定登记为「TokenPlan Max 5 小时额度不足」。接口确认了限流，额度周期来自使用方记录。该场累计 4,201,821 Token，单列在此，不计入成绩、用时和用量汇总。两款 MiniMax 在重置前的检索场均遇到 HTTP 429，未取到题图。重置后没有重开这两场，留待下次补齐。

MiniMax M4 viewed all 19 images and made 12 local calculation calls. The offline run ended after 36 min 53 s and four HTTP 429 responses without a final submission. The operator recorded this as insufficient TokenPlan Max five-hour quota. HTTP 429 confirms throttling, while the quota period comes from the operator. Its 4,201,821 tokens are excluded from all scored-run totals, as is its elapsed time. Both MiniMax web tests encountered HTTP 429 before any image was viewed. Those two tests are deferred. Network-affected attempts are excluded. No scores were imputed.

## 复算 / Recompute

运行 `node benchmark-r1.js --json` 可导出包含各场正误标记、用量及排名的结构化数据。结果中的 `null` 表示缺测或没有观测值。

Run `node benchmark-r1.js --json` for the marks, counts and rankings as structured data. Missing or unavailable measurements are `null`. The dataset omits the original responses and answer key.
