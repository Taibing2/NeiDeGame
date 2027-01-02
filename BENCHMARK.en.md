# Twin Nine · Round 1

[Home](README.md) · [中文](BENCHMARK.md) · [Run data](RUNS.md) · [Prompts and scoring](PROTOCOL.md)

**30 December 2026, 14:16 UTC** · 15 models · 39 of 46 runs scored · 8 perfect papers

GPT-6.3 Astra scored 18/18 on both hosts. GPT-6.2 Astra and GPT-6.0 Astra tied for second on pi with 17 points each.

Each model attempted all nine questions twice on the same host, once offline and once with search available. Each correct answer earned one point. The two scores determine rank, with ties sharing a place. A model needs both scores to qualify.

## Codex

All eight models completed both runs. **Ten of the 16 submissions reported that image 17 was cut off.** This was the full 6564 × 6537 subway map. The two hosts may have shown different parts of the map, so each has its own ranking.

| Rank | Model | Total / 18 | Offline / 9 | Web / 9 |
| ---: | --- | ---: | ---: | ---: |
| 1 | GPT-6.3 Astra | **18** | 9 | 9 |
| 2 | GPT-6.2 Astra | **17** | 8 | 9 |
| 3 | GPT-6.0 Astra | **14** | 7 | 7 |
| 4 | GPT-6.2 Sol | **12** | 6 | 6 |
| 5 | GPT-6.1 Sol | **11** | 4 | 7 |
| 6 | GPT-6.0 Sol | **4** | 2 | 2 |
| 7 | GPT-6.1 Terra | **2** | 0 | 2 |
| 8 | GPT-6.0 Luna | **0** | 0 | 0 |

## pi 1.12.0

Of 30 runs, 23 were scored. Eleven models completed both runs. The models listed below requested images by number. MiMo received all 19 images in a single message. Both offline MiMo sessions reached the usage limit before submission, and neither web session started.

| Rank | Model | Total / 18 | Offline / 9 | Web / 9 | Thinking time | Tokens |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 1 | GPT-6.3 Astra | **18** | 9 | 9 | 0:09:59 | 6,450,491 |
| 2 | GPT-6.2 Astra | **17** | 9 | 8 | 0:10:07 | 2,288,564 |
| 2 | GPT-6.0 Astra | **17** | 9 | 8 | 0:17:09 | 971,472 |
| 4 | GPT-6.2 Sol | **16** | 7 | 9 | 0:11:15 | 1,506,579 |
| 5 | GPT-6.1 Sol | **14** | 8 | 6 | 0:25:36 | 1,268,255 |
| 6 | Kimi K3.2 Flash | **10** | 6 | 4 | 0:46:55 | 18,800,995 |
| 7 | Kimi K3.1 Pro | **9** | 5 | 4 | 1:02:51 | 3,755,142 |
| 8 | DeepSeek V4.1 Flash 1214 | **5** | 4 | 1 | 0:35:58 | 4,167,202 |
| 9 | GPT-6.0 Sol | **1** | 0 | 1 | 0:10:44 | 876,401 |
| 10 | GPT-6.0 Luna | **0** | 0 | 0 | 0:00:58 | 183,146 |
| 10 | GPT-6.1 Terra | **0** | 0 | 0 | 0:00:31 | 154,438 |

MiniMax M3.1 Flash scored 0/9 offline. Its web run and both MiniMax M4 runs hit rate limits. Two fresh offline runs replaced interrupted sessions after the first 37 scores came in. GPT-6.0 Astra scored 9/9 and GPT-6.1 Sol scored 8/9.

**Thinking time** sums complete reasoning intervals measured by the client. The table adds the two millisecond totals before rounding to the nearest second. For GPT-6.3 Astra, 179,291 ms plus 419,406 ms gives 598,697 ms, or 9:59. Rounding each run first gives 9:58. The same one-second difference occurs for Kimi K3.2 Flash, Kimi K3.1 Pro and DeepSeek V4.1 Flash 1214.

Timing excludes separate waits for images, queues and tools. Token counts include cache and repeated context. Codex supplied no comparable time or token figures.

## How often did the models search?

Three of the 19 scored web runs recorded searches. On pi, GPT-6.2 Astra made one search call, DeepSeek V4.1 Flash 1214 made two and Kimi K3.2 Flash made nine. The other eight pi web runs logged zero calls. All eight Codex web submissions reported zero searches.

For models that completed both runs, Codex scores totaled 36/72 offline and 42/72 with search available. Three models scored higher in the web run and five tied. On pi the totals were 57/99 and 50/99. Two scores rose, three stayed the same and six fell. Each condition had one scored attempt, so the differences may also reflect how a model read the images or worked through the puzzles.

Eight models ran on both hosts. Offline they scored 36 points on Codex and 42 on pi. One model scored higher on Codex, three tied and four scored higher on pi. With search available the totals were 42 and 41. Four models scored higher on Codex, two tied and two scored higher on pi.

## Which puzzles were hardest?

The 39 submissions contained 185 correct answers, 38 incorrect answers and 128 blanks. That gives 52.7% correct across all 351 items and 83.0% correct among the 223 answers attempted. Eight submissions explicitly left all nine items blank and scored zero.

Fire accounted for 93 correct answers out of 156, and Star for 81 out of 156. The largest gap came on Q2 and Q6.

- **井井有条**　26 papers solved Q1, 25 solved Q5 and 25 solved both.
- **曲径通幽**　22 papers solved Q2 and 14 solved Q6. Thirteen solved both, nine solved only Q2 and one solved only Q6.
- **明察秋毫**　19 papers solved Q3, 17 solved Q7 and 17 solved both. Two papers gave the same wrong station for Q7. One counted an extra marker. The other got the index right but picked the adjacent station.
- **学贯中西**　26 papers solved Q4, 25 solved Q8 and 24 solved both.

The final puzzle, Zhuyong, draws on all four Fire answers. Of the 17 papers that solved all four, 11 solved the final puzzle and six left it blank. Of the other 22 papers, three answered it incorrectly and 19 left it blank.

## Checking the results

[Run data](RUNS.md) lists ranks within each track, search counts, item marks and usage. The [protocol](PROTOCOL.md) includes the prompts, image checksums and scoring rules.

Run `node benchmark-r1.js` for both rankings. Add `--json` for each run, item and pair, including unscored attempts. Use `--initial` for the original 37 scored runs.
