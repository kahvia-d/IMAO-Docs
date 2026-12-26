# IMAO 官网与玩家指南

[访问网站](https://kahvia-d.github.io/IMAO-Docs/) · [Windows](https://github.com/kahvia-d/IMAO) · [Android 发布页](https://github.com/kahvia-d/IMAO-Pocket-Releases/releases)

这里维护《鸣潮》地图工具 IMAO 和 IMAO Pocket 的简体中文帮助。使用 Astro、Starlight 和 Pagefind，部署到 GitHub Pages 的 `/IMAO-Docs/` 子路径。构建只需要本仓库。

## 本地预览

建议使用 Node.js 24 LTS 和 package.json 指定的 pnpm 10.24.0。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

开发时按终端提示打开 `/IMAO-Docs/`。全文搜索依赖构建后的 Pagefind 索引，测试搜索时使用生产预览。

```sh
pnpm build
pnpm preview
```

## 修改或添加文章

在 [src/content/docs](src/content/docs/) 下修改 Markdown。现有栏目为 `start`、`windows`、`android`、`sync`、`more`。在对应文件夹添加一个英文小写短文件名，例如 `windows/shortcuts.md`。侧栏会按 `sidebar.order` 自动排序，新增文章无需单独注册。

```md
---
title: 快捷操作示例
description: 说明游戏内如何打开当前目标的攻略。
sidebar:
  order: 6
---

在 Windows 上跟随路线时，按 <kbd>F8</kbd> 查看目标攻略。

[返回第一次使用](/IMAO-Docs/start/first-run/)
```

- 保留旧文章地址。站内链接写成 `/IMAO-Docs/栏目/文件名/`，去掉扩展名，保留末尾斜杠。图片放在 `public/media/`，用 `![图片描述](/IMAO-Docs/media/文件名)` 引用。
- 写清适用平台、操作步骤、成功标志和异常时的处理办法。截图先检查账号、UID、聊天、通知和登录信息。
- 更新摘录在 [more/updates.md](src/content/docs/more/updates.md)，由维护者按发布说明编辑。两个下载入口都使用公开的 `releases/latest`，发布新版后无需手动改包名。
- 首页内容在 [Home.astro](src/components/Home.astro)，共享导航在 [Header.astro](src/components/Header.astro)，样式在 [src/styles](src/styles/)。新建一级栏目时同步修改 [astro.config.mjs](astro.config.mjs)。

## 自动发布

推送到 `main` 后，[Pages 工作流](https://github.com/kahvia-d/IMAO-Docs/actions/workflows/pages.yml)执行锁定依赖安装、静态构建、Pagefind 索引和站内链接检查，全部通过后发布 `dist/`。拉取请求只构建和检查。可在 Actions 手动重新运行。Pages 的发布来源选择 GitHub Actions。

## 素材和核对范围

- 品牌插画、路线示意取自 [IMAO 的 README 素材](https://github.com/kahvia-d/IMAO/tree/main/Docs/images/readme)。Logo 与大小地图实景来自[早期 README 配图](https://github.com/kahvia-d/IMAO/tree/6f9143f/Docs/images/readme)，场景锚点来自 Windows 版实机截图。
- 首版按 Windows 2026.12.26.1 与 Pocket 0.6.4 核对。旧实景仅说明点位和路线的显示效果。现有实景为 Windows 版，尚缺可公开的 Pocket 触屏界面截图。手机兼容性按已确认的系统与架构要求说明，不列未经实测的机型清单。
- 两个项目的公开介绍各自列出不同的 QQ 群号，网页按出处并列。更新群号或调整入口时请同步检查 [社区与反馈](src/content/docs/more/community.md)。
- IMAO 为非官方社区工具。游戏、图标、攻略等第三方素材归各自权利人或作者所有。
