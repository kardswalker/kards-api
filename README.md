# KARDS API Documentation / KARDS API 文档

Community-maintained bilingual (Simplified Chinese & English) documentation for the **KARDS** WWII collectible card game API (REST HTTP & WebSocket), built with [VitePress](https://vitepress.dev/).

面向社区与第三方开发者的二战卡牌游戏 **KARDS** 官方 API 社区文档（REST HTTP & WebSocket），基于 [VitePress](https://vitepress.dev/) 构建，提供中英双语支持。

> **Disclaimer / 免责声明**
>
> This is an **unofficial, community-maintained** documentation project and is **not affiliated with, endorsed by, or supported by 1939 Games**. All game names, trademarks, and API endpoints belong to their respective owners. Please ensure your usage complies with the official KARDS Terms of Service and relevant laws.
>
> 本项目为**非官方的社区维护文档**，与 **1939 Games** 无任何隶属、背书或官方合作关系。所有游戏名称、商标及相关接口权利归其各自所有者所有。使用相关接口时请遵守官方服务条款及相关法律法规。

## Online Docs / 在线文档

- GitHub Pages: `https://kardswalker.github.io/kards-api/`
- Base URL: `https://kards.live.1939api.com`

## Local Development / 本地开发

```bash
# Install dependencies / 安装依赖
npm install

# Start dev server / 启动本地预览
npm run docs:dev

# Build production site / 构建静态站点
npm run docs:build

# Preview built site / 预览构建产物
npm run docs:preview
```

## Directory Structure / 目录结构

```text
.
├── .github/workflows/deploy.yml   # GitHub Pages deployment workflow
├── docs/                          # VitePress root (zh-CN)
│   ├── .vitepress/                # VitePress config & custom theme
│   ├── guide/                     # Overview, auth, conventions, errors, notes
│   ├── rest/                      # REST HTTP API docs
│   ├── websocket/                 # WebSocket API docs
│   ├── reference/                 # Data models & code examples
│   └── en/                        # English mirror (/en/)
└── templates/                     # Endpoint & event authoring templates
    ├── rest-endpoint.md
    └── websocket-event.md
```

## Authoring Templates / 文档编写模板

When documenting new endpoints or WebSocket events, follow the structures in:

- [templates/rest-endpoint.md](templates/rest-endpoint.md)
- [templates/websocket-event.md](templates/websocket-event.md)
