# 408

工具：数学二 + 英语 + 政治 + 408计算机。浏览器直接打开，零依赖，离线可用。

在线地址：<https://guotao-sun.github.io/408/>

## 包含科目

### 📐 数学二
- 武忠祥高数基础篇知识点（脑图、公式、易错点）
- 1987-2026年全部真题，共771道
- 按年份、题型筛选，分页加载
- 答案解析完整，MathJax 公式渲染

### 📖 英语
- **英语二真题练习**（`english/`，即英语首页）：2010–2026 共 17 套全卷，按原卷结构还原（完形 → 阅读 → 新题型 → 翻译 → 作文），点选项即判分并展开中文解析，支持计时与进度保存
- **词汇**（`english/vocab/`）：6551个考研大纲词汇，按必考词（26单元）、基础词（30单元）、简单词（2单元）、超纲词分类；搜索、收藏、进度自动保存
- **真题 PDF**：18 份原卷（含 2010–2022 合并本）
- **备考资料**：作文模板速记卡、阅读救命词表（网页 + PDF 双版）
- **学习笔记**（`english/notes/`）：发音连读与意群断句、阅读命题逻辑

### 📕 政治
- 五大板块知识库：马原、毛中特、史纲、思法、形策，另含「肖四附录」背诵提纲
- 知识点可折叠展开，支持搜索
- 题库含单选、多选、分析题，按板块和题型筛选
- 肖四专项：2027 四套卷交互刷题（`politics/xiao4-practice/`）+ 原卷 PDF（`politics/xiao4-papers/`）
- 分值分布和复习建议

### 💻 408 计算机学科专业基础综合
- 四门课知识点复习：数据结构、计算机组成原理、操作系统、计算机网络
- 114个知识卡片，代码高亮，对比表格
- 2009-2025年全部真题，共799道
- 按年份、题型、科目筛选，含答案解析

## 使用方式

直接用浏览器打开 `index.html` 即可。

```
.
├── index.html                    # 首页入口（4科卡片）
├── math/                         # 数学模块
│   ├── index.html
│   ├── exam_data.js              # 771题题库数据
│   └── exam_bank.js              # 题库控制器
├── english/                      # 英语模块（真题站为首页）
│   ├── index.html                # 真题站首页（练习/PDF/资料/词汇入口）
│   ├── practice/                 # 17 套交互练习页
│   ├── papers/                   # 18 份真题 PDF
│   ├── extras/                   # 作文模板卡、阅读救命词
│   ├── notes/                    # 学习笔记（Markdown）
│   ├── vocab/                    # 大纲词汇子页
│   │   ├── index.html            # 6551 词表
│   │   └── english_data.js       # 词库数据
│   └── README.md                 # 英语二子站说明
├── politics/                     # 政治模块
│   ├── index.html                # 知识点 + 题库
│   ├── politics_data.js          # 知识库+题库
│   ├── xiao4-practice/           # 肖四交互刷题
│   └── xiao4-papers/             # 肖四原卷 PDF
├── 408/                          # 计算机模块
│   ├── index.html                # 408入口页
│   ├── review.html               # 知识点复习（侧边栏）
│   ├── review_data.js            # 114个知识卡片数据
│   ├── questions.html            # 真题题库（799题）
│   └── questions_data.js         # 题库数据
└── README.md
```

## 设计风格

- 浅色暖白主题，红色强调色
- 首页使用 Aceternity UI 风格特效（Spotlight、3D卡片、粒子动画）
- 所有动画使用弹性曲线，无线性过渡
- 响应式布局，支持移动端

## 技术栈

- 纯 HTML / CSS / JavaScript
- MathJax 3（数学公式，CDN加载）
- localStorage 本地存储（进度、收藏、状态）
- 无框架，无构建工具，无后端

## 参考资源

本项目用到的数据和参考资料来自以下开源项目，特此感谢：

| 资源 | 来源 |
|------|------|
| 政治题库 (questions.json) | [jrskippy/CN_NationalPostgraduateEntranceExaminationTools](https://github.com/jrskippy/CN_NationalPostgraduateEntranceExaminationTools) |
| 政治考点知识库 | [jrskippy/CN_NationalPostgraduateEntranceExaminationTools](https://github.com/jrskippy/CN_NationalPostgraduateEntranceExaminationTools) |
| 政治知识点 | [zhaokaifengcom/kysx2-zt](https://github.com/zhaokaifengcom/kysx2-zt) |
| 英语词汇数据 | [yuanyuan12123/my-vocab-app](https://github.com/yuanyuan12123/my-vocab-app) |
| 英语大纲词汇 JSON | [3056810551/2027-kaoyan-english-redbook-json](https://github.com/3056810551/2027-kaoyan-english-redbook-json) |
| 数学二复习资料 | [jiasiqi312/kaoyan-math2](https://github.com/jiasiqi312/kaoyan-math2) |
| 408 知识点复习 (幻灯片) | [Keith9922/408-review](https://github.com/Keith9922/408-review) |
| 408 真题题库 | [kaichan-kc/408-questions](https://github.com/kaichan-kc/408-questions) |
