import type { UserConfig } from '~/types'

export const userConfig: Partial<UserConfig> = {
 site: {
    title: 'OUSHUQI',
    subtitle: '直到世界尽头',
    author: 'QI',
    description: '完美的日子，永远在迷思。',
    website: 'https://astro-theme-typography.vercel.app/',
    pageSize: 7,
    socialLinks: [
      {
        name: 'douban',
        href: 'https://github.com/moeyua/astro-theme-typography',
      },
      {
        name: 'photos',
        href: '/atom.xml',
      },
      {
        name: 'twitter',
        href: 'https://github.com/moeyua/astro-theme-typography',
      },
    ],
    navLinks: [
      {
        name: 'Posts',
        href: '/',
      },
      {
        name: 'Archive',
        href: '/archive',
      },
      {
        name: 'Categories',
        href: '/categories',
      },
      {
        name: 'Photos',
        href: '/photos',
      },
       {
        name: 'About',
        href: '/about',
      },
    ],
    categoryMap: [{ name: '胡适', path: 'hu-shi' }],
    footer: [
  // 社交链接
  links: [
    [
      name: 'douban',
      url: '/atom.xml', // 或 /rss.xml
    ],
    {
      name: 'Email',
      url: 'email@radishzz.cc',
    }
    // [
    //   name: 'qi',
    //   url: 'https://x.com/radishzz_',
    // ],
  ]
  // 建站年份
  startYear: 2025
]
  appearance: {
    theme: 'system',
    locale: 'zh-cn',
    colorsLight: {
      primary: '#444693',
      secondary: '#ff9324',
      hightlight: '#03569a',
      background: '#c3f0d3',
    },
    colorsDark: {
      primary: '#FFFFFF',
      background: '#232222',
    },
    fonts: {
      header:
        '"HiraMinProN-W6","Source Han Serif CN","Source Han Serif SC","Source Han Serif TC",serif',
      ui: '"Source Sans Pro","Roboto","Helvetica","Helvetica Neue","Source Han Sans SC","Source Han Sans TC","PingFang SC","PingFang HK","PingFang TC",sans-serif',
    },
  },
  seo: {
    twitter: '@moeyua13',
    meta: [],
    link: [],
  },
  rss: {
    fullText: true,
  },
  comment: {
    // disqus: { shortname: "typography-astro" },
    enabled: false
  },
  analytics: {
    googleAnalyticsId: '',
    umamiAnalyticsId: '',
  },
  latex: {
    katex: false,
  },
}
