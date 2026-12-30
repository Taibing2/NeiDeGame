# Twin Nine Benchmark · Round 1

[中文报告](BENCHMARK.md) · [Run-level data](RUNS.md) · [Ranking code](benchmark-r1.js) · [Puzzle revision](https://github.com/Taibing2/NeiDeGame/tree/813cbe5f5cc746baed33e0461e2131efca6dccc70c7b38cc2ee98d11ee1a630f)

**2026-12-30 09:35 UTC · 37 of 42 runs scored · 7 perfect papers · 5 unscored runs**

GPT-6.3 Astra scored 18/18 on both hosts. GPT-6.2 Astra followed with 17/18 on each. Third place went to GPT-6.2 Sol on pi (16/18) and GPT-6.0 Astra on Codex (14/18). The results describe the nine puzzles in this edition, with one accepted submission per condition.

## Leaderboards

The two hosts have separate leaderboards. Each model receives one point per correct answer on each of two nine-item papers. The paired total is the sum of the offline and search-allowed scores. A model needs both to enter the paired ranking. Each single-track rank uses all valid papers in that column. Ties share a rank, so two first places are followed by third place. Time, tokens and searches never break a tie.

**Web** means public search was available. **Searches** counts uses of that tool. A score of zero is a verified submission. Codes in place of scores are explained under [Coverage](#coverage).

### pi 1.12.0

21 of 26 runs scored. 9 models completed both conditions.

| Model | Paired rank | Total / 18 | Offline / 9 | Offline rank | Web / 9 | Web rank | Searches |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| GPT-6.3 Astra | 1 | 18 | 9 | 1 | 9 | 1 | 0 |
| GPT-6.2 Astra | 2 | 17 | 9 | 1 | 8 | 3 | 1 |
| GPT-6.2 Sol | 3 | 16 | 7 | 3 | 9 | 1 | 0 |
| Kimi K3.2 Flash | 4 | 10 | 6 | 4 | 4 | 6 | 9 |
| Kimi K3.1 Pro | 5 | 9 | 5 | 5 | 4 | 6 | 0 |
| DeepSeek V4.1 Flash 1214 | 6 | 5 | 4 | 6 | 1 | 8 | 2 |
| GPT-6.0 Sol | 7 | 1 | 0 | 7 | 1 | 8 | 0 |
| GPT-6.0 Luna | 8 | 0 | 0 | 7 | 0 | 10 | 0 |
| GPT-6.1 Terra | 8 | 0 | 0 | 7 | 0 | 10 | 0 |
| GPT-6.0 Astra | — | — | NET | — | 8 | 3 | 0 |
| GPT-6.1 Sol | — | — | NET | — | 6 | 5 | 0 |
| MiniMax M4 | — | — | H5 | — | HOLD | — | — |
| MiniMax M3.1 Flash | — | — | 0 | 7 | HOLD | — | — |

### Codex

16 of 16 runs scored. 8 models completed both conditions.

| Model | Paired rank | Total / 18 | Offline / 9 | Offline rank | Web / 9 | Web rank | Searches |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| GPT-6.3 Astra | 1 | 18 | 9 | 1 | 9 | 1 | 0 |
| GPT-6.2 Astra | 2 | 17 | 8 | 2 | 9 | 1 | 0 |
| GPT-6.0 Astra | 3 | 14 | 7 | 3 | 7 | 3 | 0 |
| GPT-6.2 Sol | 4 | 12 | 6 | 4 | 6 | 5 | 0 |
| GPT-6.1 Sol | 5 | 11 | 4 | 5 | 7 | 3 | 0 |
| GPT-6.0 Sol | 6 | 4 | 2 | 6 | 2 | 6 | 0 |
| GPT-6.1 Terra | 7 | 2 | 0 | 7 | 2 | 6 | 0 |
| GPT-6.0 Luna | 8 | 0 | 0 | 7 | 0 | 8 | 0 |

### Reading the results

- **At the top.** The two hosts agree on first and second place. GPT-6.2 Astra missed a different item in each environment. Its Codex offline run left the final answer blank, while the pi web run missed Q7. GPT-6.2 Sol scored 7 and 9 on pi and 6 in both Codex runs.
- **Other complete pairs.** Kimi K3.2 Flash scored 6 offline and 4 with search allowed, one point ahead of Kimi K3.1 Pro across two runs. K3.1 Pro made no searches. DeepSeek V4.1 Flash 1214 scored 4 and 1. One attempt in each condition cannot establish a reliable one-point difference.
- **How to read zero.** MiniMax M3.1 Flash submitted eight incorrect answers and left one blank offline. GPT-6.0 Luna explicitly left all nine blank in each of its four runs. Both behaviors earned zero, but only the former produced attempted answers.
- **Missing results.** GPT-6.0 Astra scored 8 and GPT-6.1 Sol scored 6 in the pi web track. Their offline runs had network errors. Both models keep their web ranks and have no paired rank on pi.

## Coverage

Eight GPT models were scheduled on both hosts and five other models on pi only. This gives 42 planned runs, with 88.1% scored. Runs that were never scheduled on Codex are outside the denominator.

| Model | Host and track | Code | Reason |
| --- | ---: | ---: | ---: |
| GPT-6.1 Sol | pi offline | NET | Connection interrupted |
| GPT-6.0 Astra | pi offline | NET | Connection interrupted |
| MiniMax M4 | pi offline | H5 | TokenPlan Max five-hour quota insufficient (operator classification) |
| MiniMax M4 | pi web | HOLD | Rate limited before reset, deferred |
| MiniMax M3.1 Flash | pi web | HOLD | Rate limited before reset, deferred |

MiniMax M4 viewed all 19 images and made 12 local calculation calls. The offline run ended after 36 min 53 s and four HTTP 429 responses without a final submission. The operator recorded this as insufficient TokenPlan Max five-hour quota. HTTP 429 confirms throttling, while the quota period comes from the operator. Its 4,201,821 tokens are excluded from all scored-run totals, as is its elapsed time. Both MiniMax web runs returned HTTP 429 before loading any images. They were deferred after the reset. No further requests were made for those two runs. Future additions should use fresh sessions for the missing combinations only, with a separate date to preserve the first round.

## Accuracy and participation

Across 37 papers, **168 of 333 items were correct (50.5%)**, 37 were incorrect and 128 were blank. Among the 205 items with a single submitted answer, accuracy was 82.0%. This second figure excludes blanks, including 8 papers that explicitly left every item blank. Rankings use all nine items on every valid paper.

| Track | Runs | Correct | Accuracy | Perfect | Blanks | Median seconds | Median tokens |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| pi offline | 10 | 40/90 | 44.4% | 2 | 33 | 781.0 | 997,477.5 |
| pi web | 11 | 50/99 | 50.5% | 2 | 32 | 997.1 | 660,487 |
| Codex offline | 8 | 36/72 | 50.0% | 1 | 33 | 340.0 | — |
| Codex web | 8 | 42/72 | 58.3% | 2 | 30 | 274.5 | — |

The four tracks include different sets of models. The following comparisons keep the model set fixed within each row.

### Does allowing search change the score?

Only 3 of 19 search-allowed papers used search, for 12 calls in total. None of the 7 perfect papers recorded a search. Codex counts are self-reported. pi counts come from tool events. The service can return duplicate candidates, and the tool exposes up to eight entries per call. A candidate count cannot establish how many sources were read or used.

| Model | Host | Calls | Candidates | Offline | Web |
| --- | ---: | ---: | ---: | ---: | ---: |
| Kimi K3.2 Flash | pi | 9 | 44 | 6 | 4 |
| DeepSeek V4.1 Flash 1214 | pi | 2 | 20 | 4 | 1 |
| GPT-6.2 Astra | pi | 1 | 2 | 9 | 8 |

| Host | Pairs | Offline | Web | Up / same / down | Changed / no-search pairs |
| --- | ---: | ---: | ---: | ---: | ---: |
| pi | 9 | 40/81 | 36/81 | 2 / 3 / 4 | 3 / 6 |
| Codex | 8 | 36/72 | 42/72 | 3 / 5 / 0 | 3 / 8 |

Across all valid pi papers the web group earned 50 points in 11 runs and the offline group earned 40 in 10. Restricting the comparison to the same 9 models changes the figures to 36 and 40 respectively.

Of 17 complete host–model pairs, 14 had no recorded searches. Scores still changed in 6 of those pairs. In the 3 pairs that used search, the offline total was 19/27 and the web total was 13/27. Models chose whether to search, and each run used a fresh session. The score difference cannot establish whether search helped or hurt.

### Item analysis

The first four items, the Fire paper, earned 85/148 points. The next four, the Star paper, earned 74/148. The ninth item, Zhuyong, is scored separately.

| Item | Original title | Correct | Wrong | Blank | Accuracy |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1 | 阏逢 | 24 | 2 | 11 | 64.9% |
| 2 | 柔兆 | 20 | 5 | 12 | 54.1% |
| 3 | 上章 | 17 | 6 | 14 | 45.9% |
| 4 | 玄黓 | 24 | 2 | 11 | 64.9% |
| 5 | 旃蒙 | 23 | 3 | 11 | 62.2% |
| 6 | 强圉 | 13 | 6 | 18 | 35.1% |
| 7 | 重光 | 15 | 8 | 14 | 40.5% |
| 8 | 昭阳 | 23 | 2 | 12 | 62.2% |
| 9 | 著雍 | 9 | 3 | 25 | 24.3% |

| Paired items | Both correct | Fire only | Star only | Neither |
| --- | ---: | ---: | ---: | ---: |
| Q1 and Q5 | 23 | 1 | 0 | 13 |
| Q2 and Q6 | 12 | 8 | 1 | 16 |
| Q3 and Q7 | 15 | 2 | 0 | 20 |
| Q4 and Q8 | 22 | 2 | 1 | 12 |

1. **Q6** had the fewest correct answers among the first eight items, with 13 correct and 18 blank. The largest mismatch occurred between Q2 and Q6. 8 papers solved only the first of the two, and 1 solved only the second.
2. **Q7** attracted the most wrong submissions (8). Two papers named the same incorrect station for different reasons. One counted an extra marker. The other reported the correct index but chose an adjacent station.
3. **Q9** was solved on 9 papers and left blank on 25. Among the 15 papers that solved all four Fire items, 9 also solved Q9 and 6 left it blank. Among the other 22 papers, 0 solved Q9. These dependencies make the 333 items unsuitable as independent observations.

### Matched host comparison

| Track | Shared models | Codex points | pi points | Codex higher / equal / pi higher |
| --- | ---: | ---: | ---: | ---: |
| offline | 6 | 25 | 25 | 1 / 3 / 2 |
| web | 8 | 42 | 41 | 4 / 2 / 2 |

Each row compares models with valid submissions on both hosts for that track. The sets differ between rows. Tool behavior and image rendering may affect the comparisons.

## Evaluation protocol and limitations

- **Inputs.** A fresh session received all nine rendered Chinese pages and ten map images, with no answer key, prior submissions, narrative hints or puzzle transcriptions. Image viewing and local computation were allowed. The web condition added public search and prohibited searches for the source puzzle or its solutions.
- **Scoring.** A single final answer earns one point if it matches the independently verified key, even if marked tentative. Multiple unresolved candidates, incorrect answers and blanks earn zero. Explanations receive no partial credit. Network-affected runs and incomplete or failed sessions are excluded.
- **Host controls.** Both hosts requested `high` effort. pi ran each paper in a fresh process with an explicit tool list, model checks and image-view events. Codex used fresh sessions with task-level restrictions. File and search counts on Codex come from submissions. Equal effort labels do not guarantee equal computation. The [DeepSeek alias](https://api-docs.deepseek.com/quick_start/pricing/) is recorded as used in this round.
- **Map fidelity.** Images 11 and 15 both cover the center, leaving the northwest and southwest without dedicated close-ups. Image 17 contains the complete 6564 × 6537 map. 10 Codex submissions reported truncation. Both hosts received identical files, but image delivery can differ. The separate 7087 × 7087 reference map was not used for scoring. Comparisons on a replacement map should be reported separately.
- **Timing.** Scored sessions ran on 2026-12-30 between 07:49:10–09:24:18 UTC. Codex uses reported start and end times. pi measures process duration, including waiting, transfers and tool calls. The client observed paired thinking events on 21 papers with a median cumulative duration of 391.3 seconds. These events cannot establish server-side reasoning time.
- **Token use.** The 21 scored pi submissions reported 41,380,561 tokens, including 37,645,603 cache reads (91.0%). Repeated context contributes to the totals. No per-paper Codex receipts were available. The token totals cannot be converted directly to a cost.
- **Scope.** One accepted paper per condition gives no estimate of repeatability. Selection into search, missing runs, abstentions and dependent items all affect the observed differences.

## Recompute the rankings

Run `node benchmark-r1.js` or `node benchmark-r1.js --json` for structured data. The script checks item marks, total scores, pi token components and ranks. It uses the included numeric records, with no credentials or network access. The original paper, submissions and grading key are unnecessary for this calculation. The answer key and raw logs remain private.

| Material | SHA-256 |
| --- | --- |
| Original map | `db3f8c6e901d72177ce8e2fb44be83707196fb5a7a6cc4ce8af5080a2c6fd16e` |
| Questions 01–09 | `570d8190ecf86c3b7268f8a51d915cda63afad92cf6c9d69d947e19aefca5755` |
| All inputs 01–19 | `62706f0fbf1396cdce63f4e53bd4a04a6b822bb09b26318ed236343d2192cc31` |

For a combined hash, concatenate the original file bytes in ascending two-digit order.
