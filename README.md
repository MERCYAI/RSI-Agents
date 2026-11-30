# RSI Agents · 递归自改进智能体中文精读

使用 **Quarto Books** 构建的中文论文学习网站，基于 *The Path to Recursive Self-Improving Agents: Foundation, Framework, and Future Directions*。

站点地址（部署成功后可用）：https://mercyai.github.io/RSI-Agents/

## 内容

- 八章阅读内容，以及术语速查、原文页码和资料来源。
- 五组件关系、L1–L5 能力分级、训练器三循环的交互讲解。
- 原文 PDF 与两张带出处的论文图示。
- 本地 MathJax 资源，无需远程字体或数学公式 CDN。
- 第 1–7 章基于提供的中文梳理并校对必要表述，第 8 章据原文结论补充。

## 本地阅读与编辑

安装 [Quarto 1.11.9](https://quarto.org/docs/get-started/) 后，在仓库目录运行：

```sh
quarto preview
```

直接编辑根目录下对应的 `.qmd` 文件。`sources/reading-notes.md` 保留最初的中文梳理；修改它不会自动覆盖已编辑的网站章节。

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
