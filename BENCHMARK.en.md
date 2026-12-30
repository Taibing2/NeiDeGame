# Twin Nine Benchmark · Round 1

[中文报告](BENCHMARK.md) · [Run-level data](RUNS.md) · [Ranking code](benchmark-r1.js) · [Puzzle revision](https://github.com/Taibing2/NeiDeGame/tree/813cbe5f5cc746baed33e0461e2131efca6dccc70c7b38cc2ee98d11ee1a630f)

**Final results · 2026-12-30 14:16 UTC · 39 of 46 runs scored · 8 perfect papers**

All 37 original scores stand. Two fresh offline papers on pi fill the gaps caused by network failures. Seven runs have no score. MiniMax hit rate limits on three runs. When MiMo reached its usage cap, both offline sessions stopped and neither web session was started.

GPT-6.3 Astra scored 18/18 on both hosts. GPT-6.0 Astra answered all nine questions correctly on its new pi offline paper. With 8 points on the original web paper, it now ties GPT-6.2 Astra for second at 17/18 on pi. GPT-6.1 Sol missed only Q6 in the retest, scoring 8/9 for a paired total of 14/18.

## Leaderboards

The two hosts have separate leaderboards. Each model receives one point per correct answer on each of two nine-item papers. The paired total is the sum of the offline and search-allowed scores. A model needs both to enter the paired ranking. Each single-track rank uses all valid papers in that column. Ties share a rank, so two first places are followed by third place. Time, tokens and searches never break a tie.

The web track permits public search. A zero is a verified score. Letter codes identify unscored runs.

### pi 1.12.0

23 of 30 runs scored. 11 models completed both conditions.

| Model | Paired rank | Total / 18 | Thinking time | Tokens | Offline / 9 | Offline rank | Web / 9 | Web rank |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| GPT-6.3 Astra | 1 | 18 | 0:09:59 | 6,450,491 | 9 | 1 | 9 | 1 |
| GPT-6.2 Astra | 2 | 17 | 0:10:07 | 2,288,564 | 9 | 1 | 8 | 3 |
| GPT-6.0 Astra | 2 | 17 | 0:17:09 | 971,472 | 9 | 1 | 8 | 3 |
| GPT-6.2 Sol | 4 | 16 | 0:11:15 | 1,506,579 | 7 | 5 | 9 | 1 |
| GPT-6.1 Sol | 5 | 14 | 0:25:36 | 1,268,255 | 8 | 4 | 6 | 5 |
| Kimi K3.2 Flash | 6 | 10 | 0:46:55 | 18,800,995 | 6 | 6 | 4 | 6 |
| Kimi K3.1 Pro | 7 | 9 | 1:02:51 | 3,755,142 | 5 | 7 | 4 | 6 |
| DeepSeek V4.1 Flash 1214 | 8 | 5 | 0:35:58 | 4,167,202 | 4 | 8 | 1 | 8 |
| GPT-6.0 Sol | 9 | 1 | 0:10:44 | 876,401 | 0 | 9 | 1 | 8 |
| GPT-6.0 Luna | 10 | 0 | 0:00:58 | 183,146 | 0 | 9 | 0 | 10 |
| GPT-6.1 Terra | 10 | 0 | 0:00:31 | 154,438 | 0 | 9 | 0 | 10 |
| MiniMax M3.1 Flash | — | — | — | — | 0 | 9 | RATE | — |
| MiniMax M4 | — | — | — | — | RATE | — | RATE | — |
| MiMo V2.6 Pro † | — | — | — | — | QUOTA | — | SKIP | — |
| MiMo V2.6 Flash † | — | — | — | — | QUOTA | — | SKIP | — |

**Thinking time and tokens** are summed across both papers on the paired leaderboard. [Track rankings](RUNS.md) show each paper separately. Time is the sum of complete client-side reasoning intervals, rounded to the nearest second (h:mm:ss). Time spent separately on image transfers, queuing or tool calls is excluded. Token totals include cache and repeated context. Codex has no comparable measurements (—). Neither measure affects rank.

† Both offline MiMo runs used **simulated manual input** in the pi terminal inside VS Code. Each received one message with the instructions and all 19 images. Pi resized some images automatically. Other pi models requested images by number. The source files, tool permissions and scoring rules were the same.

### Codex

16 of 16 runs scored. 8 models completed both conditions.

| Model | Paired rank | Total / 18 | Thinking time | Tokens | Offline / 9 | Offline rank | Web / 9 | Web rank |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| GPT-6.3 Astra | 1 | 18 | — | — | 9 | 1 | 9 | 1 |
| GPT-6.2 Astra | 2 | 17 | — | — | 8 | 2 | 9 | 1 |
| GPT-6.0 Astra | 3 | 14 | — | — | 7 | 3 | 7 | 3 |
| GPT-6.2 Sol | 4 | 12 | — | — | 6 | 4 | 6 | 5 |
| GPT-6.1 Sol | 5 | 11 | — | — | 4 | 5 | 7 | 3 |
| GPT-6.0 Sol | 6 | 4 | — | — | 2 | 6 | 2 | 6 |
| GPT-6.1 Terra | 7 | 2 | — | — | 0 | 7 | 2 | 6 |
| GPT-6.0 Luna | 8 | 0 | — | — | 0 | 7 | 0 | 8 |

### New results on pi

| Model | Track | Score / 9 | Thinking time | Tokens | Wrong | Blank |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| GPT-6.1 Sol | offline | 8 | 0:13:39 | 833,372 | 1 | 0 |
| GPT-6.0 Astra | offline | 9 | 0:07:04 | 350,715 | 0 | 0 |

## Coverage

Eight GPT models were scheduled on both hosts. Seven other models were scheduled on pi only. Coverage is 84.8%. Unscheduled combinations are outside the denominator. Unscored runs have no assigned value.

| Model | Track | Status | Thinking time | Reported tokens | Reason |
| --- | --- | --- | ---: | ---: | --- |
| MiniMax M4 | offline | RATE | 0:27:27 | 3,843,225 | Rate limit reported by the provider |
| MiniMax M4 | web | RATE | — | 0 | Rate limit reported by the provider |
| MiniMax M3.1 Flash | web | RATE | — | 0 | Rate limit reported by the provider |
| MiMo V2.6 Pro † | offline | QUOTA | 1:13:34 | ≥ 10,695,485 | Stopped at the usage cap reported by the operator |
| MiMo V2.6 Pro † | web | SKIP | — | — | Not started after the usage cap was reached |
| MiMo V2.6 Flash † | offline | QUOTA | 0:24:16 | — | Stopped at the usage cap reported by the operator |
| MiMo V2.6 Flash † | web | SKIP | — | — | Not started after the usage cap was reached |

**Usage on unscored runs** covers the last attempt per condition. For MiniMax (RATE), counts stop at the first HTTP 429. Both web runs were limited before any image retrieval, with zero tokens reported up to that point. The operator confirmed that MiMo reached its usage cap. Offline clocks stop at interruption (QUOTA). Pro returned partial usage only (≥). Flash returned no usable token count (—). The web runs never started (SKIP). These figures do not affect rankings or establish the plan limit or balance.

Each retest started in a fresh session. Original scores are preserved. Only verified papers contribute to score, time and token totals.

## Accuracy and participation

Across 39 papers, **185 of 351 items were correct (52.7%)**, 38 were incorrect and 128 were blank. Among the 223 items with a single answer, 83.0% were correct. The ranking includes 8 valid papers that explicitly left every answer blank.

| Track | Runs | Correct | Accuracy | Perfect | Blanks |
| --- | ---: | ---: | ---: | ---: | ---: |
| pi offline | 12 | 57/108 | 52.8% | 3 | 33 |
| pi web | 11 | 50/99 | 50.5% | 2 | 32 |
| Codex offline | 8 | 36/72 | 50.0% | 1 | 33 |
| Codex web | 8 | 42/72 | 58.3% | 2 | 30 |

### Matched offline and web scores

| Host | Pairs | Offline | Web | Up / same / down |
| --- | ---: | ---: | ---: | ---: |
| pi | 11 | 57/99 | 50/99 | 2 / 3 / 6 |
| Codex | 8 | 36/72 | 42/72 | 3 / 5 / 0 |

Changes compare each web score with its offline counterpart. Search was optional and each condition has one accepted submission, so the differences cannot establish the effect of search.

### Item analysis

The four Fire questions earned 93/156 points and the four Star questions earned 81/156. The final question uses the Fire answers and is scored separately.

| Item | Original title | Correct | Wrong | Blank | Accuracy |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1 | 阏逢 | 26 | 2 | 11 | 66.7% |
| 2 | 柔兆 | 22 | 5 | 12 | 56.4% |
| 3 | 上章 | 19 | 6 | 14 | 48.7% |
| 4 | 玄黓 | 26 | 2 | 11 | 66.7% |
| 5 | 旃蒙 | 25 | 3 | 11 | 64.1% |
| 6 | 强圉 | 14 | 7 | 18 | 35.9% |
| 7 | 重光 | 17 | 8 | 14 | 43.6% |
| 8 | 昭阳 | 25 | 2 | 12 | 64.1% |
| 9 | 著雍 | 11 | 3 | 25 | 28.2% |

| Paired items | Both correct | Fire only | Star only | Neither |
| --- | ---: | ---: | ---: | ---: |
| Q1 / Q5 | 25 | 1 | 0 | 13 |
| Q2 / Q6 | 13 | 9 | 1 | 16 |
| Q3 / Q7 | 17 | 2 | 0 | 20 |
| Q4 / Q8 | 24 | 2 | 1 | 12 |

Among the first eight questions, Q6 had the fewest correct answers (14). In the Q2/Q6 pair, 10 papers solved exactly one question. 9 solved only the Fire version and 1 only the Star version.

Q7 received 8 incorrect answers. Two original papers chose the same incorrect station. One counted an extra marker. The other calculated the correct index but selected an adjacent station.

Of the 17 papers that solved all four Fire items, 11 solved Q9, 0 got it wrong and 6 left it blank. Among the remaining 22 papers, 0 solved Q9. These dependencies mean the 351 item responses cannot be treated as independent observations.

### Matched host comparison

| Track | Shared models | Codex points | pi points | Codex higher / equal / pi higher |
| --- | ---: | ---: | ---: | ---: |
| offline | 8 | 36 | 42 | 1 / 3 / 4 |
| web | 8 | 42 | 41 | 4 / 2 / 2 |

Each row compares only models that completed the same track on both hosts. Image rendering, tools and reasoning budgets may also affect the scores.

## Evaluation protocol and limitations

- **Inputs.** A fresh session received all nine rendered Chinese pages and ten map images, with no answer key, prior submissions, narrative hints or puzzle transcriptions. Image viewing and local computation were allowed. The web condition added public search and prohibited searches for the source puzzle or its solutions.
- **Scoring.** A single final answer earns one point if it matches the independently verified key, even if marked tentative. Multiple unresolved candidates, incorrect answers and blanks earn zero. Explanations receive no partial credit. Network-affected runs and incomplete or failed sessions are excluded.
- **Host controls.** Both hosts requested `high` effort. pi ran each paper in a fresh process with an explicit tool list, model checks and image-delivery records. Codex used fresh sessions with task-level restrictions. File and search counts on Codex come from submissions. Equal effort labels do not guarantee equal computation. The [DeepSeek alias](https://api-docs.deepseek.com/quick_start/pricing/) is recorded as used in this round.
- **Map fidelity.** Images 11 and 15 both cover the center, leaving the northwest and southwest without dedicated close-ups. Image 17 contains the complete 6564 × 6537 map. 10 Codex submissions reported truncation. Both hosts received identical files, but image delivery can differ. The separate 7087 × 7087 reference map was not used for scoring. Comparisons on a replacement map should be reported separately.

## Recompute the rankings

Run `node benchmark-r1.js` for the tables or `node benchmark-r1.js --json` for structured data. Add `--initial` to reproduce the original 37/42 snapshot. The `runs` array holds accepted papers. The `unscored` array lists missing conditions and any usage recorded. The script rejects replacements of valid papers and recomputes ranks, pairs and item scores from the marks. It also totals thinking time and tokens for each pair. The answer key, submissions and call logs stay local.

| Material | SHA-256 |
| --- | --- |
| Original map | `db3f8c6e901d72177ce8e2fb44be83707196fb5a7a6cc4ce8af5080a2c6fd16e` |
| Questions 01–09 | `570d8190ecf86c3b7268f8a51d915cda63afad92cf6c9d69d947e19aefca5755` |
| All inputs 01–19 | `62706f0fbf1396cdce63f4e53bd4a04a6b822bb09b26318ed236343d2192cc31` |

For a combined hash, concatenate the original file bytes in ascending two-digit order.
