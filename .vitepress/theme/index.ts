/**
 * 小白看板 —— 自定义主题入口。
 *
 * 在默认主题之上做四件事：
 *   1. 换掉视觉：品牌色、字体、卡片、表格（见 custom.css）
 *   2. 全站挂一个公众号悬浮入口，让读者在任何教程页都能找到帮助
 *   3. 在首页使用项目已有的橙色品牌横幅，保持视觉一致
 *   4. 站长的主页、博客、GitHub 放在导航、首页、教程末尾和公众号面板（OwnerLinks）
 */
import { trackPageView } from './analytics'
import DefaultTheme from 'vitepress/theme'
import { useData } from 'vitepress'
import { h, ref, onMounted, onUnmounted } from 'vue'
import type { Theme } from 'vitepress'
import './custom.css'

const QR = 'https://cdn.jsdelivr.net/gh/webkubor/free-imgbed@main/projects/xiaobai-kanban/sumengcheng-mp-qr.jpg'
const BANNER =
  'https://cdn.jsdelivr.net/gh/webkubor/free-imgbed@main/blog/projects/xiaobai-kanban-banner/banner.webp'

/** 站长的三个入口。图标由 custom.css 按 data-icon 画，about.md 里用的是同一套写法。 */
const OWNER_LINKS = [
  { icon: 'home', text: '个人主页', note: '所有项目的入口', href: 'https://webkubor.online/' },
  { icon: 'book', text: '博客', note: '开发经验和项目复盘', href: 'https://webkubor.online/articles' },
  { icon: 'github', text: 'GitHub', note: '开源项目的代码', href: 'https://github.com/webkubor' }
]

const ownerLinks = (variant: string, title = '', notes = false) =>
  h('nav', { class: ['xb-owner', `xb-owner--${variant}`], 'aria-label': '站长的主页、博客和 GitHub' }, [
    title ? h('p', { class: 'xb-owner__title' }, title) : null,
    ...OWNER_LINKS.map((l) =>
      h(
        'a',
        {
          class: 'xb-owner__link no-icon',
          'data-icon': l.icon,
          href: l.href,
          title: l.text,
          target: '_blank',
          rel: 'noopener noreferrer'
        },
        [h('span', { class: 'xb-owner__text' }, [l.text, notes ? h('small', null, l.note) : null])]
      )
    )
  ])

/** 教程页没有页脚，入口放在正文末尾；「关于我们」正文里已经有了，不再重复。 */
const DocOwner = {
  name: 'DocOwner',
  setup() {
    const { page } = useData()
    return () => (page.value.relativePath === 'docs/about.md' ? null : ownerLinks('doc', '站长 webkubor'))
  }
}

/**
 * 首页首屏插图：直接用项目已有的橙色品牌横幅。
 *
 * 为什么不用默认的 hero.image：默认主题把图片塞进一个 320×320 的圆形容器里，
 * 横向 banner 会被裁掉大半。这里改用插槽自己渲染，保持横幅原比例。
 */
const HeroBanner = {
  name: 'HeroBanner',
  render() {
    return h('img', {
      class: 'xb-hero-banner',
      src: BANNER,
      alt: '小白看板 · 让学习与任务管理更简单高效',
      width: 1672,
      height: 941,
      loading: 'eager',
      fetchpriority: 'high',
      decoding: 'async'
    })
  }
}

/**
 * 悬浮的公众号入口。默认收起，点一下展开二维码面板。
 * 收起态只占右下角一个小胶囊，不挡正文；移动端宽度收窄。
 */
const SupportFab = {
  name: 'SupportFab',
  setup() {
    const open = ref(false)
    const close = () => (open.value = false)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    onMounted(() => window.addEventListener('keydown', onKey))
    onUnmounted(() => window.removeEventListener('keydown', onKey))

    return () =>
      h('div', { class: ['xb-fab', open.value ? 'is-open' : ''] }, [
        open.value
          ? h('div', { class: 'xb-fab__panel', role: 'dialog', 'aria-label': '关注公众号「苏梦城」' }, [
              h('button', { class: 'xb-fab__close', 'aria-label': '关闭', onClick: close }, '×'),
              h('img', { src: QR, alt: '公众号「苏梦城」二维码：扫码关注后留言', class: 'xb-fab__qr', width: 430, height: 430, loading: 'lazy' }),
              h('p', { class: 'xb-fab__title' }, '关注公众号「苏梦城」'),
              h('p', { class: 'xb-fab__desc' }, '卡住了就在公众号里留言，说清你想做什么、卡在哪一步。'),
              h('p', { class: 'xb-fab__hint' }, [
                '基础答疑免费。网站本身的问题，去',
                h('a', { href: 'https://webkubor.online/feedback?project=xiaobai-kanban', target: '_blank', rel: 'noopener noreferrer' }, '问题反馈')
              ]),
              ownerLinks('panel')
            ])
          : null,
        h(
          'button',
          {
            class: 'xb-fab__btn',
            'aria-label': open.value ? '收起公众号面板' : '卡住了，关注公众号留言',
            'aria-expanded': open.value,
            onClick: () => (open.value = !open.value)
          },
          [
            h('span', { class: 'xb-icon', 'data-icon': 'chat' }),
            h('span', null, open.value ? '收起' : [h('span', { class: 'xb-fab__more' }, '卡住了？'), '来留言'])
          ]
        )
      ])
  }
}

export default {
  extends: DefaultTheme,
  enhanceApp({ router }) {
    if (typeof window === 'undefined') return
    router.onAfterRouteChanged = () => trackPageView()
  },
  setup() {
    onMounted(() => trackPageView())
  },
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'layout-bottom': () => h(SupportFab),
      'home-hero-image': () => h(HeroBanner),
      'home-hero-after': () => ownerLinks('home', '站长 webkubor', true),
      'nav-bar-content-after': () => ownerLinks('nav'),
      'nav-screen-content-after': () => ownerLinks('screen', '站长 webkubor'),
      'doc-after': () => h(DocOwner)
    })
  }
} satisfies Theme
