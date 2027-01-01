import { defineConfig } from 'vitepress'
import { labelTableCells } from './theme/table-labels'

/**
 * 小白看板 —— 双入口文档站。
 *
 * 设计要点（对应仓库里本来就存在的两种角色）：
 *   👤 真人（小白）：/ 起步 → /INDEX 目录 → /docs/* 教程
 *   🤖 Agent      ：/AGENTS.md —— 纯 Markdown，不经 HTML 包装，Agent 直接读
 *
 * 所以本站对同一份内容提供两种取用方式：
 *   1. 渲染后的页面（人类可读）
 *   2. 构建时复制到 dist 的原始 .md（Agent 可读，路径与仓库一致）
 *   外加 /llms.txt 作为「给 LLM 的站点索引」。
 */
export default defineConfig({
  lang: 'zh-CN',
  title: '小白看板',
  description: '从低成本的 AI 上手教程和开源工具开始，学会做出、验收并发布自己的作品。',

  // Cloudflare Pages 挂在子域根路径上
  base: '/',
  // 输出 /AGENTS 而不是 /AGENTS.html
  cleanUrls: true,
  // 使用专用构建目录，避免清理旧 dist 时被批量删除保护拦截。
  outDir: '.vitepress/site-dist',
  // 这些目录不是站点内容，别当页面处理
  srcExclude: ['node_modules/**', 'scripts/**', 'README.en.md', 'CONTRIBUTING.md', '.github/**', '.claude/**'],

  // 让搜索引擎发现教程与各个公开仓库的独立介绍页。
  sitemap: { hostname: 'https://xiaobai.supercli.site' },

  // 每页输出 canonical，统一到 xiaobai.supercli.site，旧域 301 过来不算重复内容。
  transformHead({ pageData }) {
    const path = pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
    return [['link', { rel: 'canonical', href: `https://xiaobai.supercli.site/${path}` }]]
  },

  // ⚠️ 为什么目录页叫 catalog.md 而不是 INDEX.md：
  // macOS 的文件系统默认大小写不敏感，而首页必须是 index.md —— 于是
  // INDEX.md 编译出的 INDEX.html 会和 index.html 撞成同一个文件，两者互相覆盖
  // （实测：/INDEX 显示了首页内容、/ 反而 404，更糟的是写 index.md 会直接覆盖
  // INDEX.md 的源文件）。改名是唯一干净的解法：VitePress 的 rewrites 试过，
  // 会触发「Cannot find module .temp/catalog.md.js」的内部解析错误。

  markdown: { config: (md) => md.use(labelTableCells) },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg', media: '(prefers-color-scheme: light)' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon-dark.svg', media: '(prefers-color-scheme: dark)' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#f5821f' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: '小白看板 —— 让 Agent 帮你写代码' }],
    [
      'meta',
      {
        property: 'og:description',
        content:
          '从免费的 AI 教程与开源工具起步，学着把自己的想法做成、验收并发布。'
      }
    ],
    [
      'meta',
      {
        name: 'keywords',
        content: 'AI 编程教程,Agent 教程,vibe coding,免费 AI 编程,magpie,小白学 AI'
      }
    ]
  ],

  themeConfig: {
    logo: { light: '/favicon.svg', dark: '/favicon-dark.svg' },
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    darkModeSwitchLabel: '主题',
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '目录',
    lastUpdated: { text: '最后更新于' },

    nav: [
      { text: '首页', link: '/' },
      { text: '小白入口', link: '/README' },
      {
        text: '教程',
        items: [
          { text: '新手入口', link: '/docs/what-is-agent' },
          { text: '快速上手', link: '/docs/about-cli' },
          { text: '进阶技能', link: '/docs/from-zero-to-shipped' },
          { text: 'vibe coding 主线', link: '/docs/vibe-coding-path' },
          { text: '真事里学', link: '/docs/practice-what-is-done' },
          { text: '省钱与配置', link: '/docs/magpie' },
          { text: '全部目录', link: '/catalog' }
        ]
      },
      { text: 'Skills', link: '/docs/skills' },
      { text: '工具箱', link: '/docs/tools/index' },
      { text: '最近更新', link: '/docs/updates' },
      {
        text: '关于',
        items: [
          { text: '关于我们', link: '/docs/about' },
          { text: '站长的想法', link: '/docs/owner-notes' }
        ]
      }
    ],

    sidebar: [
      { text: '最近更新', link: '/docs/updates' },
      {
        text: '新手入口（从这里开始）',
        collapsed: false,
        items: [
          { text: '01 · Agent 是什么？', link: '/docs/what-is-agent' },
          { text: '02 · 我为什么要用？', link: '/docs/why-agent' },
          { text: '03 · 3 分钟第一次实战', link: '/docs/first-project' },
          { text: '04 · 怎么跟 Agent 说话', link: '/docs/how-to-speak-to-agent' },
          { text: '05 · 术语大白话词典', link: '/docs/glossary' }
        ]
      },
      {
        text: '快速上手（装工具 + 学流程）',
        collapsed: false,
        items: [
          { text: '06 · 认识 CLI：AI 的手脚', link: '/docs/about-cli' },
          { text: '07-10 · 自检 / 安装 / 登录 / Git 工作流', link: '/README' }
        ]
      },
      {
        text: '进阶技能',
        collapsed: false,
        items: [
          { text: '11 · 从零到上线：完整心智链', link: '/docs/from-zero-to-shipped' },
          { text: '12 · 怎么把需求讲清楚 ⭐', link: '/docs/how-to-write-requirements' },
          { text: '13 · 申请 Agent 邮箱', link: '/docs/mail' }
        ]
      },
      {
        text: 'vibe coding 主线（会用 AI 写代码的看这条）',
        collapsed: false,
        items: [
          { text: '主线地图', link: '/docs/vibe-coding-path' },
          { text: 'V1 · 什么是 vibe coding', link: '/docs/vibe-coding-what' },
          { text: 'V2 · 一轮该做多小', link: '/docs/vibe-coding-loop' },
          { text: 'V3 · 怎么验收与纠偏 ⭐', link: '/docs/vibe-coding-review' },
          { text: 'V4 · 分工与长期不失控', link: '/docs/vibe-coding-boundary' }
        ]
      },
      {
        text: '真事里学（实战短文）',
        collapsed: false,
        items: [
          { text: 'P1 · 什么算做完', link: '/docs/practice-what-is-done' },
          { text: 'P2 · 收拾干净', link: '/docs/practice-clean-up' },
          { text: 'P3 · 分活省额度', link: '/docs/practice-split-work' },
          { text: 'P4 · 规矩太多会卡住', link: '/docs/practice-too-many-rules' },
          { text: 'P5 · 问题要修到底', link: '/docs/practice-fix-to-the-end' }
        ]
      },
      {
        text: '省钱与配置（不想花钱的看这条）',
        collapsed: false,
        items: [
          { text: '装上 magpie：先用免费模型', link: '/docs/magpie' }
        ]
      },
      // Skills 和工具箱共用一套用途分类名，规则见 CONTRIBUTING.md「按用途归类」。
      {
        text: 'Skills（给 Agent 加本事）',
        collapsed: false,
        items: [
          { text: '全部 Skills', link: '/docs/skills' },
          { text: '写东西', link: '/docs/skills#写东西' },
          { text: '做图和设计', link: '/docs/skills#做图和设计' },
          { text: '写代码和协作', link: '/docs/skills#写代码和协作' },
          { text: '办公和邮件', link: '/docs/skills#办公和邮件' },
          { text: '整理和清理', link: '/docs/skills#整理和清理' },
          { text: '真实案例：品牌设计', link: '/docs/brand-design' }
        ]
      },
      {
        text: '工具箱（按用途找）',
        collapsed: false,
        items: [
          { text: '工具总目录', link: '/docs/tools/index' },
          {
            text: '写东西',
            collapsed: true,
            items: [
              { text: '写作规范', link: '/docs/tools/writing-standard-skills' },
              { text: 'Typora 写作主题', link: '/docs/tools/typora-Bloom-theme' }
            ]
          },
          {
            text: '做图和设计',
            collapsed: true,
            items: [
              { text: '出图：MUSE AV 与 CLI', link: '/docs/tools/museav-cli' },
              { text: 'Logo 设计', link: '/docs/tools/logo-brand-designer' },
              { text: '微信表情包', link: '/docs/tools/charmoji-sticker-skill' },
              { text: '聊天效果图', link: '/docs/tools/chat-mood-gen' },
              { text: '壁纸编辑器', link: '/docs/tools/wallpaper-generator' },
              { text: '免费图床', link: '/docs/tools/free-imgbed' }
            ]
          },
          {
            text: '做视频和音乐',
            collapsed: true,
            items: [
              { text: '短剧与短视频 muse·tv', link: '/docs/tools/muse-tv' },
              { text: '简谱编辑器', link: '/docs/tools/jianpu-editor' }
            ]
          },
          {
            text: '写代码和协作',
            collapsed: true,
            items: [
              { text: '开发协作 dev-skills', link: '/docs/tools/dev-skills' },
              { text: '看前端报错 Agent Eyes', link: '/docs/tools/vite-plugin-agent-eyes' },
              { text: '新版本提醒', link: '/docs/tools/vite-plugin-refresh-guard' },
              { text: 'AI 流式接收', link: '/docs/tools/ai-sse-kit' },
              { text: 'AI 状态球', link: '/docs/tools/ai-orb' },
              { text: '项目体检', link: '/docs/tools/scorecard' }
            ]
          },
          {
            text: '办公和邮件',
            collapsed: true,
            items: [
              { text: 'Mac 邮箱 Wicket', link: '/docs/tools/wicket' },
              { text: '飞书 / 企微通知', link: '/docs/tools/im-notify-kit' }
            ]
          },
          {
            text: '整理和清理',
            collapsed: true,
            items: [
              { text: '死代码清理', link: '/docs/tools/deadcode-reaper-skill' },
              { text: '本机 skill 清单', link: '/docs/tools/skillhub' }
            ]
          },
          {
            text: '省钱和看用量',
            collapsed: true,
            items: [
              { text: '套餐比价', link: '/docs/tools/awesome-coding-plan' },
              { text: 'Claude 用量状态栏', link: '/docs/tools/claude-usage-statusline' },
              { text: 'DSH 模型管理', link: '/docs/tools/dsh-llm-hub' },
              { text: 'Agent 用量称重', link: '/docs/tools/harnessweight' },
              { text: '上下文精简 fovea', link: '/docs/tools/fovea' }
            ]
          },
          {
            text: '密钥和装软件',
            collapsed: true,
            items: [
              { text: '密钥库 kyvault', link: '/docs/tools/kyvault' },
              { text: 'PATH 诊断', link: '/docs/tools/path-guard' },
              { text: '命令行工具目录', link: '/docs/tools/supercli' }
            ]
          },
          {
            text: '给 Agent 添帮手',
            collapsed: true,
            items: [
              { text: '本地视觉模型', link: '/docs/tools/mlx-vlm-kit' },
              { text: 'DSH 素材库', link: '/docs/tools/dsh-museav-assets' },
              { text: 'DSH 主题', link: '/docs/tools/dsh-bloom-theme' }
            ]
          },
          {
            text: '站长的网站',
            collapsed: true,
            items: [
              { text: '个人工具总站', link: '/docs/tools/webkubor' },
              { text: '小白看板', link: '/docs/tools/xiaobai-kanban' }
            ]
          }
        ]
      },
      {
        text: '关于',
        collapsed: false,
        items: [
          { text: '我们是谁、靠什么活着', link: '/docs/about' },
          { text: '卡住了？公众号留言（答疑免费）', link: '/docs/about#卡住了-直接问' },
          { text: '站长的想法', link: '/docs/owner-notes' }
        ]
      },
      {
        text: '给 Agent',
        collapsed: false,
        items: [
          { text: 'AGENTS.md 操作手册', link: '/AGENTS' },
          { text: '全部目录', link: '/catalog' }
        ]
      }
    ],

    // 站长的主页、博客、GitHub 由主题渲染（图标 + 文字），见 theme/index.ts 的 OwnerLinks。

    // 仓库在 GitHub，每页给一个「在 GitHub 编辑」入口
    editLink: {
      pattern: 'https://github.com/supercli-site/xiaobai-kanban/edit/main/:path',
      text: '在 GitHub 上编辑此页'
    },

    footer: {
      message:
        '<span class="xb-owner xb-footer-owner"><a class="xb-owner__link" data-icon="home" href="https://webkubor.online/" target="_blank" rel="noopener noreferrer">个人主页</a><a class="xb-owner__link" data-icon="book" href="https://webkubor.online/articles" target="_blank" rel="noopener noreferrer">博客</a><a class="xb-owner__link" data-icon="github" href="https://github.com/webkubor" target="_blank" rel="noopener noreferrer">GitHub</a></span>以 MIT 协议开源 · 让每个人都能便宜甚至免费用上 AI · <a href="/docs/about">关于我们</a> · <a href="https://webkubor.online/feedback?project=xiaobai-kanban" target="_blank" rel="noopener noreferrer">问题反馈</a>',
      copyright: '小白看板 · xiaobai.supercli.site'
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索', buttonAriaLabel: '搜索' },
          modal: {
            noResultsText: '没有找到',
            resetButtonTitle: '清空',
            backButtonTitle: '关闭搜索',
            displayDetails: '显示详情',
            footer: { selectText: '打开', navigateText: '切换', closeText: '关闭' }
          }
        }
      }
    },

    // Agent 想拿原文时，页脚给一条稳定的机器可读入口
    docFooterText: undefined
  }
})
