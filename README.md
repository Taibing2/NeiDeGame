# 双生九题 · Twin Nine

火卷和星卷各有四道看图谜题，最后一题是「著雍」。解题时请留意卷首的画和北京地铁线路图。

Twin Nine is a Chinese puzzle set. Fire and Star have four puzzles each, followed by a final puzzle, Zhuyong. Look closely at the illustrated headers and the Beijing subway map.

[下载题面 · Download ZIP](https://github.com/Taibing2/NeiDeGame/archive/refs/heads/main.zip)　·　[京港地铁高清图 · HD rail map](https://cdnwww.mtr.bj.cn/bjmtr/default/IFZpac3uvuQeIRkzgIR_I.jpg)　·　[地图来源 · Source](https://www.mtr.bj.cn/article/line)

## 第一轮排名 · Round 1

**2026-12-30**　·　15 个型号 / models　·　39/46 场计分 / scored runs　·　8 场满分 / perfect scores

每个型号各答两次，一次离线，一次允许检索。每场满分 9 分，按两场总分排名，同分并列。只完成一场的成绩见[逐场记录](RUNS.md)。

Each ranking combines two nine-point runs on the same host, one offline and one with search available. Ties share a rank. [Run data](RUNS.md) includes single attempts.

### Codex

8 个型号完成了全部 16 场。其中 10 场报告图 17（6564 × 6537 的地铁全图）显示不全。

All eight models completed both runs. In 10 of the 16 runs, the model reported seeing only part of the full map in image 17 (6564 × 6537).

| 名次 Rank | 模型 Model | 总分 Total / 18 | 离线 Offline / 9 | 可检索 Web / 9 |
| ---: | --- | ---: | ---: | ---: |
| 1 | GPT-6.3 Astra | **18** | 9 | 9 |
| 2 | GPT-6.2 Astra | **17** | 8 | 9 |
| 3 | GPT-6.0 Astra | **14** | 7 | 7 |
| 4 | GPT-6.2 Sol | **12** | 6 | 6 |
| 5 | GPT-6.1 Sol | **11** | 4 | 7 |
| 6 | GPT-6.0 Sol | **4** | 2 | 2 |
| 7 | GPT-6.1 Terra | **2** | 0 | 2 |
| 8 | GPT-6.0 Luna | **0** | 0 | 0 |

### pi 1.12.0

30 场中有 23 场计分，11 个型号完成两场。表中各型号按需调图。MiMo 的两场离线测试一次收到 19 张图，均在交卷前用完额度。

Of 30 runs, 23 were scored. Eleven models completed both runs. The models below requested images by number. Both offline MiMo sessions received all 19 images at once and reached their usage limit before submitting.

| 名次 Rank | 模型 Model | 总分 Total / 18 | 离线 Offline / 9 | 可检索 Web / 9 | 思考 Time | Tokens |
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

时间和 Token 均为两场合计。思考时间先加毫秒数再取整，和逐场取整后相加有时会差 1 秒。

Time and tokens cover both runs. Rounding the combined time to the nearest second can give a one-second difference from adding the displayed times.

两个环境共计 19 场允许检索的有效测试，其中 3 场有检索记录。pi 统计工具调用次数，Codex 采用答卷自报次数。

Three of the 19 scored web runs recorded a search. Counts come from tool calls on pi and self-reports on Codex.

[中文报告](BENCHMARK.md)　·　[English report](BENCHMARK.en.md)　·　[逐场记录 / Run data](RUNS.md)　·　[提示词与验答 / Prompts and scoring](PROTOCOL.md)

## 打开题面 · Play offline

解压后打开 `index.html`。点「帝都潜龙图」查站，或下载上方的高清图后点「载入本地图」。拖动地图可平移，用双指或鼠标滚轮可缩放。

浏览器会在本机保存答案和草稿。点「复制九题答案」可按题号导出，打印时只印当前一题。页面不上传答案。

Unzip the download and open `index.html`. Use the station list or load the linked HD map. Drag to pan and pinch or scroll to zoom. Your browser saves progress locally. Use **Copy answers** for all nine answers or print the current puzzle.

在本目录运行以下命令，即可打开[中文界面](http://127.0.0.1:8080/)或[英文界面](http://127.0.0.1:8080/?lang=en)。题面保留中文。

To use [English controls](http://127.0.0.1:8080/?lang=en), run the following command in the project directory. The puzzle text stays in Chinese.

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

## 复算排名 · Recompute the rankings

用 Node.js 运行 [benchmark-r1.js](benchmark-r1.js)。`--json` 导出逐场数据，`--initial` 查看补测前的排名。

Run the script with Node.js. Use `--json` for run data or `--initial` for the first 37 scored runs.

```sh
node benchmark-r1.js
node benchmark-r1.js --json
node benchmark-r1.js --initial
```

第一轮使用的 6564 × 6537 地铁图与上方的 7087 × 7087 参考图版本不同。[复测说明](PROTOCOL.md)列出了原图和题图的 SHA-256。

Round 1 used a 6564 × 6537 map. The 7087 × 7087 map linked above is a later edition. See the [protocol](PROTOCOL.md) for the original file checksums.
