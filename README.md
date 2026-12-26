# IMAO 文档站

[访问网站](https://kahvia-d.github.io/IMAO-Docs/) · [Windows](https://github.com/kahvia-d/IMAO) · [Android](https://github.com/kahvia-d/IMAO-Pocket-Releases/releases)

这里维护《鸣潮》地图工具 IMAO 和 IMAO Pocket 的玩家指南。使用 Astro、Starlight 和 Pagefind，在 GitHub Pages 发布。

## 本地预览

使用 Node.js 22.14+ 或 24 LTS 与 pnpm 10。

```sh
pnpm install
pnpm dev
```

按终端提示打开 `/IMAO-Docs/`。运行 `pnpm build` 和 `pnpm preview` 可检查生产构建及中文搜索。

## 参与编辑

在 `src/content/docs/` 中修改 Markdown，保留已有文章地址。请写明适用平台、操作步骤和成功标志，图片中不要包含账号或个人信息。提交 PR 通过构建检查后，合并到 `main` 即可触发部署。

首页插画和路线示意来自 [IMAO 主仓库](https://github.com/kahvia-d/IMAO/tree/main/Docs/images/readme)。本项目为非官方社区工具，与游戏运营方无隶属关系。
