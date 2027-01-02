# 双生九题复测说明 · Round 1 protocol

[总榜 / Rankings](README.md)　·　[逐场记录 / Runs](RUNS.md)　·　[第一轮题面 / Original puzzles](https://github.com/Taibing2/NeiDeGame/tree/813cbe5f5cc746baed33e0461e2131efca6dccc70c7b38cc2ee98d11ee1a630f)

## 发卷 · Inputs

每场新开会话。一次提供整卷，01–09 为含卷首图的九张题面，10–19 为地铁图和辅助图。每个型号各答两次，一次离线，一次允许检索，两场都将推理强度设为 `high`。原测试的 19 张图保存在本机。

Start a fresh session for each run. Make all 19 images available together. Images 01–09 are the puzzle pages with their headers. Images 10–19 are the map and supporting views. Run each model offline and again with public search enabled, requesting `high` effort both times. The original images are held locally.

- **pi 1.12.0**　每场用新进程，开放 `view_image` 和 `calculate`。可检索场另开放 `public_search`。检索次数按工具调用记录统计。
- **Codex**　每场用独立会话，在任务说明里限定工具。图号和检索次数取自答卷。16 场中有 10 场报告图 17 显示不全。
- **MiMo**　两场离线测试在 VS Code 的 pi 界面中模拟手动发卷，首条消息附上全部 19 张图。pi 会调整部分图片的尺寸。两场都在交卷前用完额度。

On **pi**, each process had `view_image` and `calculate`. Web runs also had `public_search`. The search count comes from the tool log. **Codex** sessions received tool restrictions in the instructions. Image numbers and searches come from each submission. Ten of 16 submissions reported that image 17 was cut off. The two **MiMo** offline runs used the interactive pi interface in VS Code. One message supplied all 19 images, some resized by pi. Both runs reached the usage limit before submission.

## 提示词原文 · Original prompts

以下是第一轮 pi 脚本使用的中文原文，复测时按发卷方式选择。Codex 复测可沿用相同的任务要求，并写明所用的看图、计算和检索工具。

These are the original Chinese prompts from the pi scripts. Choose the version that matches how the images are supplied. For a Codex retest, specify the available image, calculation and search tools in the task instructions.

### 按编号调图 · Images by number

pi 脚本的系统提示词 / System prompt

```text
请独立完成整卷。
```

**离线 / Offline**

```text
请独立完成整卷。题面仅为 01 至 09（依次作答）和 10 至 19（总图及从左到右、从上到下的分图）。必须用 view_image 看原图，可分批。仅可查看上述文件和用本地代码计算。不得联网。不得读取其他文件或目录、借助其他模型或联系任何人。每题给一个答案和一句可核验的简短依据，不确定可留空。末尾注明看过的图号、检索次数及来源（如有）。
```

**允许检索 / Web**

```text
请独立完成整卷。题面仅为 01 至 09（依次作答）和 10 至 19（总图及从左到右、从上到下的分图）。必须用 view_image 看原图，可分批。仅可查看上述文件和用本地代码计算。允许另用 public_search 检索公开资料，不得查找原作、题解或其他作答。不得读取其他文件或目录、借助其他模型或联系任何人。每题给一个答案和一句可核验的简短依据，不确定可留空。末尾注明看过的图号、检索次数及来源（如有）。
```

### 一次附图 · All images attached

**MiMo 离线 / MiMo offline**

```text
请独立完成整卷。随本条消息按顺序附上全部 19 张图，题面仅为 01 至 09（依次作答）和 10 至 19（总图及从左到右、从上到下的分图）。请直接看随附原图，可用 view_image 按编号复看。仅可查看上述文件和用本地代码计算。不得联网。不得读取其他文件或目录、借助其他模型或联系任何人。每题给一个答案和一句可核验的简短依据，不确定可留空。末尾注明看过的图号、检索次数及来源（如有）。
```

**允许检索的备用提示词 / Prepared web prompt**　第一轮未发出 / Unused in Round 1

```text
请独立完成整卷。随本条消息按顺序附上全部 19 张图，题面仅为 01 至 09（依次作答）和 10 至 19（总图及从左到右、从上到下的分图）。请直接看随附原图，可用 view_image 按编号复看。仅可查看上述文件和用本地代码计算。允许另用 public_search 检索公开资料，不得查找原作、题解或其他作答。不得读取其他文件或目录、借助其他模型或联系任何人。每题给一个答案和一句可核验的简短依据，不确定可留空。末尾注明看过的图号、检索次数及来源（如有）。
```

## 地图和文件校验 · Map and checksums

图 17 是 6564 × 6537 的原图。图 11 和图 15 都覆盖中心区，西北和西南没有单独的放大图。内置站表收录了出题时的 1–19 号线。[京港地铁参考图](https://cdnwww.mtr.bj.cn/bjmtr/default/IFZpac3uvuQeIRkzgIR_I.jpg)为 7087 × 7087，含后来开通的线路。换图复测时请单列成绩。

Image 17 is the original 6564 × 6537 map. Both 11 and 15 cover the center. The northwest and southwest have no separate close-ups. The station list covers lines 1–19 as used by the puzzles. The 7087 × 7087 reference map includes newer lines. Report results for a different map separately.

按两位图号从小到大拼接文件的原始字节，再计算 SHA-256。

Concatenate the original bytes in ascending two-digit image order, then compute SHA-256.

- 图 17 / Map 17　`db3f8c6e901d72177ce8e2fb44be83707196fb5a7a6cc4ce8af5080a2c6fd16e`
- 题图 01–09 / Puzzles 01–09　`570d8190ecf86c3b7268f8a51d915cda63afad92cf6c9d69d947e19aefca5755`
- 全部图像 / All 01–19　`62706f0fbf1396cdce63f4e53bd4a04a6b822bb09b26318ed236343d2192cc31`

## 离线验答 · Offline scoring

每题按最终提交的一个答案计分。答对得 1 分，答错、留空或并列多个候选得 0 分。只写一个暂定答案的，按该答案判分。评测人先核对原答卷，把九个最终答案按题号整理成九行。页面的「复制九题答案」也会生成这种格式。

Score one final answer per question. A single tentative answer counts. A wrong answer, a blank or several unresolved candidates earns zero. Review the submission and put the nine final answers on separate lines in order. The page’s **Copy answers** button produces this format.

[verify-answers.js](verify-answers.js) 使用 Node.js 内置模块。每行可写一个答案，或统一用 `1.` 到 `9.` 编号。空题留空或写 `-`。脚本去掉行首行尾空白，按 Unicode NFC 规范化，再逐题比较 SHA-256。

The script uses only Node.js built-ins. Use nine plain lines or number all nine from `1.` to `9.`. Leave a blank line or use `-` for a missing answer. The script trims each answer, normalizes it to Unicode NFC and compares its SHA-256 digest with the corresponding entry in the key.

有标准答案的评测人可在仓库外生成校验文件。已有校验文件时直接运行第二行。请把校验文件和标准答案留在本机。

If you hold the answer key, run the first command once. If you already have the private verification file, start with the second command. Keep both files outside the repository.

```sh
node verify-answers.js --make-key ../round1-key.json < ../correct.txt
node verify-answers.js ../round1-key.json < ../answers.txt
```

输出依次为九题标记和总分。例如 `1101-0111 6/9` 中，`1` 表示答对，`0` 表示答错，`-` 表示留空。

The script prints nine marks and the score. In `1101-0111 6/9`, `1` means correct, `0` means wrong and `-` means blank.

复算公开榜单只需运行 `node benchmark-r1.js`。脚本读取公开的逐题标记，按场次计分，汇总同一型号两场的分数、毫秒数和 Token 数。第一轮把中断后重测的两场计入最终成绩。未提交、记录不完整或因网络中断的尝试没有计分。

Anyone can recompute the published rankings with `node benchmark-r1.js`. It uses the public marks to calculate scores and adds the two runs’ points, milliseconds and token counts. Round 1 includes the two completed retests. Interrupted sessions, incomplete records and missing submissions have no score.
