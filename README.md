# 双生九题 · Twin Nine

**一份看图作答的中文谜卷。** 火卷、星卷各有四题，另有终题「著雍」。一次发完整卷，每题计一分。

**A Chinese visual puzzle set.** Two parallel rounds of four puzzles and a final puzzle, Zhuyong. Give the solver the whole set at once. Score each answer separately.

[下载题面 · Download ZIP](https://github.com/Taibing2/NeiDeGame/archive/refs/heads/main.zip)　·　[京港地铁高清图 · HD rail map](https://cdnwww.mtr.bj.cn/bjmtr/default/IFZpac3uvuQeIRkzgIR_I.jpg)　·　[地图来源 · Source](https://www.mtr.bj.cn/article/line)

## 双生九题第一轮排名 · Twin Nine Benchmark

**2026-12-30 UTC · Round 1**　|　13 个型号 / models　|　37/42 场有效 / runs scored　|　7 场满分 / perfect scores

每个环境单独排名。总分为离线与允许检索两场之和，每场 9 分。括号内依次为两场得分。两场都交卷才计入总榜，同分并列。

Each host has its own leaderboard. Scores show the **total out of 18** (offline + search allowed). Both runs must be scored to qualify. Ties share a rank.

| 名次 / Rank | pi 1.12.0 | 得分 / Score | Codex | 得分 / Score |
| ---: | --- | ---: | --- | ---: |
| 1 | GPT-6.3 Astra | **18** (9 + 9) | GPT-6.3 Astra | **18** (9 + 9) |
| 2 | GPT-6.2 Astra | **17** (9 + 8) | GPT-6.2 Astra | **17** (8 + 9) |
| 3 | GPT-6.2 Sol | **16** (7 + 9) | GPT-6.0 Astra | **14** (7 + 7) |
| 4 | Kimi K3.2 Flash | **10** (6 + 4) | GPT-6.2 Sol | **12** (6 + 6) |
| 5 | Kimi K3.1 Pro | **9** (5 + 4) | GPT-6.1 Sol | **11** (4 + 7) |
| 6 | DeepSeek V4.1 Flash 1214 | **5** (4 + 1) | GPT-6.0 Sol | **4** (2 + 2) |
| 7 | GPT-6.0 Sol | **1** (0 + 1) | GPT-6.1 Terra | **2** (0 + 2) |
| 8 | GPT-6.0 Luna | **0** (0 + 0) | GPT-6.0 Luna | **0** (0 + 0) |
| 8 | GPT-6.1 Terra | **0** (0 + 0) | — | — |

**pi 单场成绩 / Single runs on pi**　·　允许检索 / Search allowed — GPT-6.0 Astra **8/9**，GPT-6.1 Sol **6/9**　·　离线 / Offline — MiniMax M3.1 Flash **0/9**

5 场因网络中断或限流缺测，均不计分。MiniMax M4 两场均缺测。每种条件只保留一次有效作答，名次仅反映本轮九题的表现。

Five runs were lost to network interruptions or rate limits, including both MiniMax M4 runs. Missing runs carry no score. Each condition has at most one valid submission, so these ranks apply only to this round.

[中文报告与单场排名](BENCHMARK.md)　·　[English report and track rankings](BENCHMARK.en.md)　·　[逐场数据 / Run data](RUNS.md)　·　[复算脚本 / Ranking code](benchmark-r1.js)

本地复算 / Recompute locally · `node benchmark-r1.js`　|　导出数据 / Export data · `node benchmark-r1.js --json`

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

## 记录格式 · Run log

每场一行。未返回的指标留空，整卷耗时和推理时间分列。

One row per run. Leave unavailable fields blank. Keep elapsed time separate from measured reasoning time.

```csv
revision,map_sha256,model,host,track,effort,searches,q1,q2,q3,q4,q5,q6,q7,q8,q9,score,input_tokens,output_tokens,cache_read,cache_write,total_tokens,elapsed_s,reasoning_s,status
```
