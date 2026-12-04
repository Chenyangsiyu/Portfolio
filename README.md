# Yangsiyu Chen · Portfolio（法语 / 英语）

纯 HTML + CSS + JavaScript 静态网站，不依赖任何框架，也不需要构建步骤。
默认法语；右上角 FR | EN 原地切换，切换后打开其他页面会保持同一种语言。

## 文件夹结构

```
index.html        首页（作品、经历、教育、能力、联系）
craie.html        CRAIE 案例页
cyma.html         Cyma 案例页
assets/css/site.css
assets/js/site.js 语言切换、项目卡片（点击 / 手机滑动）、经历折叠、复制邮箱
assets/img/       按项目分文件夹的图片；logos/ 是学校和公司 logo
vercel.json       干净网址（/craie、/cyma）+ 旧链接跳转（/en、/zh、/lv…）
```

## 上线（替换旧网站）

1. 在 GitHub 仓库里**先删掉所有旧文件**（index.html、en/、zh/、lv.html、sweat.html、ikea.html、旧的 assets/ 等）。
2. 把这个文件夹**里面的内容**（不是文件夹本身）上传到仓库根目录，commit。
3. Vercel 会自动重新部署。设置不用改：Framework Preset 选 *Other*，Build Command 和 Output Directory 留空。

旧链接仍然可用：`/en` 会打开英文首页，`/en/cyma` 打开英文 Cyma；`/zh`、`/lv`、`/ikea`、`/sweat` 会回到首页。

## 在电脑上预览

在这个文件夹里运行 `python -m http.server 8000`，然后打开 http://localhost:8000
（直接双击 HTML 看不到图片，因为图片路径以 `/` 开头。）

## 怎么改文字

每段文字都写了两遍，并排放着：
`<span class="fr">法语</span><span class="en">英语</span>`，两个都要改。
图片的 `alt` 是法语描述，`data-alt-en` 是英语描述。

## 还没填的

- Cyma 的「在 Figma 中体验原型」按钮暂时没放（还没有链接）。
- 「预约 30 分钟通话」现在会打开一封写好主题的邮件；以后有 Calendly / Cal.com 链接可以替换。
