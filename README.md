<p align="center">
  <a href="https://www.cettong.cn/"><img src="./docs/cettong-flame-book.png" width="100%" alt="CET通 1.0 · 四六级真题索引。橙红色像素火焰从展开的书页间升起，焰心里藏着一尾白鱼。"></a>
</p>

<div align="center">

**找回上次练的那一套，从年份、月份和套次开始。**

[访问 CET通](https://www.cettong.cn/)　·　[本地运行](#本地运行)　·　[内容与授权](./COPYRIGHT.md)　·　[反馈问题](https://github.com/whoamiARC/cettong1.0/issues)　·　[Star History](#star-history)

[![Source code MIT](https://img.shields.io/badge/Code-MIT-123168?style=flat-square)](./LICENSE)
[![Next.js 16](https://img.shields.io/badge/Next.js-16-123168?style=flat-square&logo=nextdotjs&logoColor=ffffff)](./package.json)
[![React 19](https://img.shields.io/badge/React-19-123168?style=flat-square&logo=react&logoColor=7ddaff)](./package.json)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-123168?style=flat-square&logo=typescript&logoColor=ffffff)](./tsconfig.json)
[![GitHub Stars](https://img.shields.io/github/stars/whoamiARC/cettong1.0?label=Stars&style=flat-square&color=ffca32&labelColor=123168)](https://github.com/whoamiARC/cettong1.0/stargazers)

</div>

## CET通 1.0

CET通是一个独立开发的大学英语四、六级备考工具。1.0 把每场考试整理成一张索引卡，按时间从近到远排列。比如想接着练「2025 年 6 月四级第 2 套」，先选四级，再找到对应年份和套次，就能回到同一页。

| 找到场次 | 进入练习 | 回来复盘 |
| --- | --- | --- |
| 四级、六级分开浏览，按年份分组，月份和套次一目了然。 | 在同一页查看试卷信息，有配套音频时可用浏览器播放器练听力。 | 每套都有独立页面，可以存进浏览器书签。有解析的场次可在原页核对。 |

> **关于使用范围**　本项目由社区独立维护，与考试主办方无隶属关系。MIT 许可适用于项目自有源代码。试卷、答案解析和录音等资料的使用权需另行核实，详见[内容与授权](./COPYRIGHT.md)。

## 本地运行

使用 Node.js 24 和 npm。下面的命令适合只研究页面、索引和交互的开发者，会跳过试卷、音频目录和第三方资料同步脚本。

```sh
git clone --filter=blob:none --depth 1 --no-checkout https://github.com/whoamiARC/cettong1.0.git
cd cettong1.0
git sparse-checkout set --no-cone '/*' '!/public/library/' '!/scripts/sync-from-wehuster.ts'
git checkout master
npm ci
npm run dev
```

打开 [localhost:3000](http://localhost:3000)。本地开发无需数据库或账号。精简检出仍会显示场次列表，未提供对应文件的试卷和音频链接无法打开。测试这些交互时，请使用自制样例或已获得相应许可的文件。

<details>
<summary><strong>从索引到页面，代码在哪里？</strong></summary>

| 想修改的部分 | 入口 |
| --- | --- |
| 场次编号、排序、按年份分组 | [src/lib/library.ts](./src/lib/library.ts) |
| 四级与六级的列表和详情路由 | [src/app/library](./src/app/library) |
| 试卷、音频和答案区域 | [src/components/exam-detail.tsx](./src/components/exam-detail.tsx) |
| 配色与响应式样式 | [src/app/globals.css](./src/app/globals.css) |
| 静态导出配置 | [next.config.ts](./next.config.ts) |

执行 `npm run build` 生成静态页面，输出目录为 `out/`。Next.js 会复制 `public/` 下的文件。公开部署前请核对输出目录的内容、站点域名和联系方式。仓库原有的 Pages 工作流还会检查资料完整性，精简检出仅用于本地开发和构建。

</details>

## 参与改进

发现套次标错或页面显示异常，可以[提交 Issue](https://github.com/whoamiARC/cettong1.0/issues/new)。写明考试级别、年月、套次和复现步骤即可。欢迎改进索引、无障碍体验和手机布局，请勿上传整卷、解析扫描件或录音。

版权问题请通过[专用反馈说明](./COPYRIGHT.md#权利反馈)私下联系维护者，避免在公开 Issue 中暴露个人信息。

## Star History

<a href="https://www.star-history.com/#whoamiARC/cettong1.0&amp;Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=whoamiARC/cettong1.0&amp;type=Date&amp;theme=dark">
    <img width="100%" src="https://api.star-history.com/svg?repos=whoamiARC/cettong1.0&amp;type=Date" alt="CET通 1.0 在 GitHub 上的 Star 历史曲线">
  </picture>
</a>

<p align="center">如果这套索引帮你省下了找题的时间，欢迎给 CET通 点一颗 ⭐</p>
