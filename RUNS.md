# 第一轮逐场记录 · Round 1 runs

[总榜 / Rankings](README.md)　·　[中文报告](BENCHMARK.md)　·　[English report](BENCHMARK.en.md)　·　[复算 / Code](benchmark-r1.js)

2026-12-30 UTC　·　39 场计分，7 场未计分。每个型号两行，依次为离线和允许检索。名次只在同一环境、同一条件内计算。`1` 表示答对，`0` 表示答错，`-` 表示留空。

39 runs were scored and seven were unscored. Each model has an offline row and a web row. Ranks compare runs on the same host and track. The nine marks show correct (`1`), wrong (`0`) and blank (`-`) answers.

## Codex

检索次数来自答卷自报。最后一列标出报告图 17 显示不全的 10 场。其余 6 场没有报告这一情况。

Search counts are self-reported. The last column flags the 10 of 16 submissions that reported a cropped map in image 17. A dash means the submission made no such report.

| 模型 Model | 场次 Track | 名次 Rank | 得分 / 9 | 检索 Searches | Q1–4　Q5–8　Q9 | 错 | 空 | 图 17 截断报告 |
| --- | --- | ---: | ---: | ---: | --- | ---: | ---: | ---: |
| GPT-6.3 Astra | offline | 1 | 9 | 0 | `1111 1111 1` | 0 | 0 | — |
| GPT-6.3 Astra | web | 1 | 9 | 0 | `1111 1111 1` | 0 | 0 | — |
| GPT-6.2 Astra | offline | 2 | 8 | 0 | `1111 1111 -` | 0 | 1 | 有 Yes |
| GPT-6.2 Astra | web | 1 | 9 | 0 | `1111 1111 1` | 0 | 0 | 有 Yes |
| GPT-6.0 Astra | offline | 3 | 7 | 0 | `1111 1011 -` | 1 | 1 | 有 Yes |
| GPT-6.0 Astra | web | 3 | 7 | 0 | `1111 1-11 -` | 0 | 2 | 有 Yes |
| GPT-6.2 Sol | offline | 4 | 6 | 0 | `-111 -111 -` | 0 | 3 | — |
| GPT-6.2 Sol | web | 5 | 6 | 0 | `-111 -111 -` | 0 | 3 | — |
| GPT-6.1 Sol | offline | 5 | 4 | 0 | `1101 1-0- -` | 2 | 3 | 有 Yes |
| GPT-6.1 Sol | web | 3 | 7 | 0 | `1111 1-11 -` | 0 | 2 | 有 Yes |
| GPT-6.0 Sol | offline | 6 | 2 | 0 | `---1 ---1 -` | 0 | 7 | 有 Yes |
| GPT-6.0 Sol | web | 6 | 2 | 0 | `1--- 1--- -` | 0 | 7 | 有 Yes |
| GPT-6.1 Terra | offline | 7 | 0 | 0 | `---- ---- -` | 0 | 9 | 有 Yes |
| GPT-6.1 Terra | web | 6 | 2 | 0 | `1--- 1--- -` | 0 | 7 | 有 Yes |
| GPT-6.0 Luna | offline | 7 | 0 | 0 | `---- ---- -` | 0 | 9 | — |
| GPT-6.0 Luna | web | 8 | 0 | 0 | `---- ---- -` | 0 | 9 | — |

## pi 1.12.0

检索次数按 `public_search` 调用计。时间按场次四舍五入到秒，总榜先加两场毫秒数再取整。GPT-6.3 Astra、Kimi K3.2 Flash、Kimi K3.1 Pro 和 DeepSeek V4.1 Flash 1214 的总榜时间比本表两项相加多 1 秒。

Searches count `public_search` calls. Each row rounds to the nearest second. The paired ranking sums milliseconds before rounding, which adds one second for GPT-6.3 Astra, Kimi K3.2 Flash, Kimi K3.1 Pro and DeepSeek V4.1 Flash 1214.

| 模型 Model | 场次 Track | 名次 Rank | 得分 / 9 | 检索 Searches | Q1–4　Q5–8　Q9 | 错 | 空 | 思考 Time | Tokens |
| --- | --- | ---: | ---: | ---: | --- | ---: | ---: | ---: | ---: |
| GPT-6.3 Astra | offline | 1 | 9 | 0 | `1111 1111 1` | 0 | 0 | 0:02:59 | 1,790,948 |
| GPT-6.3 Astra | web | 1 | 9 | 0 | `1111 1111 1` | 0 | 0 | 0:06:59 | 4,659,543 |
| GPT-6.2 Astra | offline | 1 | 9 | 0 | `1111 1111 1` | 0 | 0 | 0:04:52 | 1,005,166 |
| GPT-6.2 Astra | web | 3 | 8 | 1 | `1111 1101 1` | 1 | 0 | 0:05:15 | 1,283,398 |
| GPT-6.0 Astra | offline | 1 | 9 | 0 | `1111 1111 1` | 0 | 0 | 0:07:04 | 350,715 |
| GPT-6.0 Astra | web | 3 | 8 | 0 | `1111 1-11 1` | 0 | 1 | 0:10:05 | 620,757 |
| GPT-6.2 Sol | offline | 5 | 7 | 0 | `1111 1-11 -` | 0 | 2 | 0:04:44 | 846,092 |
| GPT-6.2 Sol | web | 1 | 9 | 0 | `1111 1111 1` | 0 | 0 | 0:06:31 | 660,487 |
| GPT-6.1 Sol | offline | 4 | 8 | 0 | `1111 1011 1` | 1 | 0 | 0:13:39 | 833,372 |
| GPT-6.1 Sol | web | 5 | 6 | 0 | `1111 1-01 -` | 1 | 2 | 0:11:57 | 434,883 |
| Kimi K3.2 Flash | offline | 6 | 6 | 0 | `11-1 11-1 -` | 0 | 3 | 0:25:50 | 7,906,654 |
| Kimi K3.2 Flash | web | 6 | 4 | 9 | `11-1 10-0 0` | 3 | 2 | 0:21:04 | 10,894,341 |
| Kimi K3.1 Pro | offline | 7 | 5 | 0 | `1001 1101 0` | 4 | 0 | 0:26:07 | 989,789 |
| Kimi K3.1 Pro | web | 6 | 4 | 0 | `1001 1001 -` | 4 | 1 | 0:36:43 | 2,765,353 |
| DeepSeek V4.1 Flash 1214 | offline | 8 | 4 | 0 | `1001 1001 0` | 5 | 0 | 0:17:26 | 2,261,448 |
| DeepSeek V4.1 Flash 1214 | web | 8 | 1 | 2 | `0000 0001 -` | 7 | 1 | 0:18:31 | 1,905,754 |
| GPT-6.0 Sol | offline | 9 | 0 | 0 | `---- ---- -` | 0 | 9 | 0:05:27 | 603,715 |
| GPT-6.0 Sol | web | 8 | 1 | 0 | `1--- 0--- -` | 1 | 7 | 0:05:17 | 272,686 |
| GPT-6.0 Luna | offline | 9 | 0 | 0 | `---- ---- -` | 0 | 9 | 0:00:32 | 72,911 |
| GPT-6.0 Luna | web | 10 | 0 | 0 | `---- ---- -` | 0 | 9 | 0:00:26 | 110,235 |
| GPT-6.1 Terra | offline | 9 | 0 | 0 | `---- ---- -` | 0 | 9 | 0:00:06 | 76,738 |
| GPT-6.1 Terra | web | 10 | 0 | 0 | `---- ---- -` | 0 | 9 | 0:00:25 | 77,700 |
| MiniMax M3.1 Flash | offline | 9 | 0 | 0 | `0000 0000 -` | 8 | 1 | 0:14:24 | 2,141,963 |
| MiniMax M3.1 Flash | web | — | RATE | — | — | — | — | — | 0 |
| MiniMax M4 | offline | — | RATE | — | — | — | — | 0:27:27 | 3,843,225 |
| MiniMax M4 | web | — | RATE | — | — | — | — | — | 0 |
| MiMo V2.6 Pro | offline | — | QUOTA | — | — | — | — | 1:13:34 | ≥ 10,695,485 |
| MiMo V2.6 Pro | web | — | SKIP | — | — | — | — | — | — |
| MiMo V2.6 Flash | offline | — | QUOTA | — | — | — | — | 0:24:16 | — |
| MiMo V2.6 Flash | web | — | SKIP | — | — | — | — | — | — |

- **RATE**　MiniMax 遇到限流。用量计至首次 HTTP 429。两场 web 测试在取图前就收到限流响应，已记录的 Token 为 0。
- **QUOTA**　MiMo 两场离线测试都在收到 19 张图后用完额度。Pro 的用量只记录了一部分，Flash 没有可核实的 Token 数。
- **SKIP**　MiMo 的两场 web 测试未开始。

未计分的场次列出最后一次尝试的用量。`—` 表示没有记录或该项不适用。补测的两场是 GPT-6.0 Astra 和 GPT-6.1 Sol 的离线卷。

**RATE** counts usage up to the first HTTP 429. Both rate-limited web runs stopped before fetching images and reported zero tokens. **QUOTA** marks the two offline MiMo sessions that reached the usage limit after receiving all 19 images. Pro has a partial token count and Flash has no verified count. **SKIP** marks the two MiMo web sessions that never started.

Usage for an unscored run covers its last attempt. A dash indicates missing or inapplicable data. The two retests were the offline runs for GPT-6.0 Astra and GPT-6.1 Sol.
