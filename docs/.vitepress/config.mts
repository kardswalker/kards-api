import { defineConfig } from 'vitepress'

export default defineConfig({
  base: '/kards-api/',
  cleanUrls: true,
  lastUpdated: true,

  themeConfig: {
    socialLinks: [
      { icon: 'github', link: 'https://github.com/kardswalker/kards-api' }
    ],
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: {
                buttonText: '搜索文档',
                buttonAriaLabel: '搜索文档'
              },
              modal: {
                noResultsText: '无法找到相关结果',
                resetButtonTitle: '清除查询条件',
                footer: {
                  selectText: '选择',
                  navigateText: '切换',
                  closeText: '关闭'
                }
              }
            }
          }
        }
      }
    }
  },

  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      title: 'KARDS API 文档',
      description: '二战卡牌游戏 KARDS 官方 API 社区文档（RESTful HTTP & WebSocket）',
      themeConfig: {
        nav: [
          { text: '指南', link: '/guide/overview' },
          { text: 'REST API', link: '/rest/' },
          { text: 'WebSocket', link: '/websocket/' },
          { text: '参考', link: '/reference/models' }
        ],
        sidebar: [
          {
            text: '指南',
            collapsed: false,
            items: [
              { text: '概述与免责声明', link: '/guide/overview' },
              { text: '认证与鉴权', link: '/guide/authentication' },
              { text: '公共请求头与响应结构', link: '/guide/conventions' },
              { text: '错误码说明', link: '/guide/errors' },
              { text: '注意事项', link: '/guide/notes' }
            ]
          },
          {
            text: 'RESTful HTTP API',
            collapsed: false,
            items: [
              { text: 'REST 总览', link: '/rest/' },
              { text: '系统与配置', link: '/rest/system' },
              { text: '认证与会话', link: '/rest/auth' },
              { text: '玩家与档案', link: '/rest/player' },
              { text: '卡牌与卡组', link: '/rest/cards' },
              { text: '对局与匹配', link: '/rest/matches' },
              { text: '竞技场', link: '/rest/draft' },
              { text: '商店与活动', link: '/rest/store' }
            ]
          },
          {
            text: 'WebSocket API',
            collapsed: false,
            items: [
              { text: 'WebSocket 协议与总览', link: '/websocket/' }
            ]
          },
          {
            text: '参考资料',
            collapsed: false,
            items: [
              { text: '数据模型', link: '/reference/models' },
              { text: '调用示例', link: '/reference/examples' }
            ]
          }
        ],
        editLink: {
          pattern: 'https://github.com/kardswalker/kards-api/edit/main/docs/:path',
          text: '在 GitHub 上编辑此页'
        },
        footer: {
          message: '非官方社区维护文档，与 1939 Games 无任何隶属或官方合作关系。',
          copyright: 'Copyright © 2026 kardswalker'
        },
        docFooter: {
          prev: '上一页',
          next: '下一页'
        },
        outline: {
          label: '页面导航'
        },
        lastUpdated: {
          text: '最后更新于'
        },
        returnToTopLabel: '回到顶部',
        sidebarMenuLabel: '菜单',
        darkModeSwitchLabel: '主题'
      }
    },

    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      title: 'KARDS API Docs',
      description: 'Community documentation for the KARDS WWII card game API (RESTful HTTP & WebSocket)',
      themeConfig: {
        nav: [
          { text: 'Guide', link: '/en/guide/overview' },
          { text: 'REST API', link: '/en/rest/' },
          { text: 'WebSocket', link: '/en/websocket/' },
          { text: 'Reference', link: '/en/reference/models' }
        ],
        sidebar: [
          {
            text: 'Guide',
            collapsed: false,
            items: [
              { text: 'Overview & Disclaimer', link: '/en/guide/overview' },
              { text: 'Authentication', link: '/en/guide/authentication' },
              { text: 'Headers & Response Format', link: '/en/guide/conventions' },
              { text: 'Error Codes', link: '/en/guide/errors' },
              { text: 'Notes & Best Practices', link: '/en/guide/notes' }
            ]
          },
          {
            text: 'RESTful HTTP API',
            collapsed: false,
            items: [
              { text: 'REST Overview', link: '/en/rest/' },
              { text: 'System & Config', link: '/en/rest/system' },
              { text: 'Auth & Session', link: '/en/rest/auth' },
              { text: 'Player & Profile', link: '/en/rest/player' },
              { text: 'Cards & Decks', link: '/en/rest/cards' },
              { text: 'Matches & Matchmaking', link: '/en/rest/matches' },
              { text: 'Draft', link: '/en/rest/draft' },
              { text: 'Store & Events', link: '/en/rest/store' }
            ]
          },
          {
            text: 'WebSocket API',
            collapsed: false,
            items: [
              { text: 'WebSocket Overview', link: '/en/websocket/' }
            ]
          },
          {
            text: 'Reference',
            collapsed: false,
            items: [
              { text: 'Data Models', link: '/en/reference/models' },
              { text: 'Code Examples', link: '/en/reference/examples' }
            ]
          }
        ],
        editLink: {
          pattern: 'https://github.com/kardswalker/kards-api/edit/main/docs/:path',
          text: 'Edit this page on GitHub'
        },
        footer: {
          message: 'Unofficial community-maintained documentation. Not affiliated with or endorsed by 1939 Games.',
          copyright: 'Copyright © 2026 kardswalker'
        }
      }
    }
  }
})
