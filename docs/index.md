---
layout: home

hero:
  name: KARDS API
  text: 非官方社区开发文档
  tagline: 面向社区与第三方开发者的二战卡牌游戏 KARDS 接口参考（RESTful HTTP & WebSocket）
  actions:
    - theme: brand
      text: 快速开始与免责声明
      link: /guide/overview
    - theme: alt
      text: RESTful HTTP API
      link: /rest/
    - theme: alt
      text: WebSocket API
      link: /websocket/

features:
  - title: REST & WebSocket 混合协议
    details: 涵盖基于 HTTPS 的 RESTful 接口与实时通信 WebSocket 协议，统一规范请求与消息格式。
  - title: 认证与公共规范
    details: 系统整理认证鉴权流程、公共请求头、响应包裹结构及通用分页与编码约定。
  - title: 错误码与数据模型
    details: 提供清晰的 HTTP 状态码、业务错误码、连接关闭码及核心数据模型定义。
  - title: 中英双语与多语言示例
    details: 简体中文与 English 镜像同步维护，附带 cURL、Python、TypeScript 调用示例。
---

::: warning 免责声明
本项目是由社区维护的**非官方**技术文档，与 **1939 Games** 无任何隶属、授权或官方合作关系。KARDS 及其相关商标、游戏资源与接口所有权均归 1939 Games 所有。请在使用任何接口时严格遵守官方服务条款（ToS），勿用于破坏游戏公平性、自动化脚本作弊或未授权的商业用途。
:::

## 接口基址约定

- **REST Base URL**：`https://kards.live.1939api.com`
- **WebSocket Endpoint**：`wss://ws.live.1939api.com/ws`（由 [`POST /session`](/rest/auth) 下发，参见 [WebSocket 协议与总览](/websocket/)）
- **版本说明**：本接口体系不采用固定版本号路径前缀，若具体接口存在特殊路径或协议头约定，将在对应页面单独说明。
