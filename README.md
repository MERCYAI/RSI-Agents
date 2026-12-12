# RSI Agents · 综述精读与具身 RSI 专题

使用 **Quarto Books** 构建的中文论文学习网站，基于 *The Path to Recursive Self-Improving Agents: Foundation, Framework, and Future Directions*。

站点地址：[RSI Agents](https://mercyai.github.io/RSI-Agents/)

## 内容

网站按三个主分区组织，侧栏默认收起，进入章节时展开所在分区：

- **基础框架**：原综述八章，从定义、分级到单组件与协同改进。
- **具身研究**：路线总览、先修方法、框架与策略、改进器、世界模型，以及 RoboEvo²、Real2Worlds2Real、Embodied-Harness 单篇精读。
- **研究实践**：证据与实验设计、选题与实践路线、术语及资料出处。

首页提供三个阅读入口；完整目录保留在侧栏。页面文件名与链接保持稳定，`_quarto.yml` 的章节顺序同时决定侧栏和上一页 / 下一页。

主要内容与功能：

- 八章阅读内容，以及术语速查、原文页码和资料来源。
- 五组件关系、L1–L5 能力分级、训练器三循环的交互讲解。
- 原文 PDF 与两张带出处的论文图示。
- 本地 MathJax 资源，无需远程字体或数学公式 CDN。
- 第 1–7 章基于提供的中文梳理并校对必要表述，第 8 章据原文结论补充。
- 七章具身 RSI 专题涵盖基础方法、Harness × Policy、改进器与课程、世界模型、证据评测及研究路线。[路线总览与论文索引](https://mercyai.github.io/RSI-Agents/embodied-overview.html#paper-index) 于 2026-12-12 增补 16 篇，现收录 35 篇，可筛选本次新增并展开实验细节。
- RoboEvo² 独立精读（2026-12-01 更新）：结合阅读笔记与原文，详解 P2H / H2P、CPD、持续学习、实验和复现边界。
- Real2Worlds2Real 独立精读（2026-12-02 更新）：以用户梳理为主，对照 v2 原文，保留七部分结构、螺母教学推演与完整 DAgger 补充知识。
- Embodied-Harness 独立精读（2026-12-09 更新）：以用户梳理为主，对照 v2 原文，详解双智能体、分层记忆、证据反思、方法公式和实验，并保留杯子抓取教学示例。
- 可按路线与关键词筛选论文；关闭 JavaScript 仍可阅读全部目录。
- 逐篇标注版本、更新对象、反馈、实现状态与实验边界，区分原文发现和研究建议。

## 本地阅读与编辑

安装 [Quarto 1.11.9](https://quarto.org/docs/get-started/) 后，在仓库目录运行：

```sh
quarto preview
```

直接编辑根目录下对应的 `.qmd` 文件。`sources/reading-notes.md` 保留最初的中文梳理；修改它不会自动覆盖已编辑的网站章节。

具身论文导航位于 `includes/embodied-catalog.html`，交互与样式分别位于 `assets/embodied.js`、`assets/embodied.scss`。更新论文时同步核对章节与导航的版本、代码状态。

```sh
quarto render
python scripts/check_site.py _book
```

生成的网站位于 `_book/`。完整复制该目录后可以由任意静态 HTTP 服务提供访问。

## GitHub Pages

`.github/workflows/publish.yml` 在推送到 `main` 时构建、检查并发布。仓库的 **Settings → Pages → Source** 应设为 **GitHub Actions**。私有仓库能否启用 Pages 取决于账户方案；部署需使用仓库允许的访问方式。

## 原论文与版权

作者：Shuaiqi Liu、Zhengkai Lin、Yuxiang Zhang、Yuanyi Ren、Yue Wu、Yongbin Li、Zheng Wang、Zhihang Fu、Jieping Ye。

- [预印本及许可](https://www.preprints.org/manuscript/202608.0051)
- DOI: [10.20944/preprints202608.0051.v1](https://doi.org/10.20944/preprints202608.0051.v1)
- [作者项目站](https://self-improving-agent.com/)

论文 PDF 及原图采用原作者的 CC BY 4.0 许可。本站为中文学习笔记，与原论文作者的官方网站分别维护。第三方 MathJax 许可保存在 `assets/vendor/mathjax/LICENSE`。
