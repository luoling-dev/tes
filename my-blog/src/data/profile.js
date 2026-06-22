// 集中存放所有个人数据。
// 修改本文件即可定制整个网页内容，无需改动组件代码。
//
// icon 字段使用 lucide-react 图标名（区分大小写）：
// https://lucide.dev/icons
//
// category 用于 Skills 分组：dev | design | life

export const profile = {
  name: '小宇宙',
  englishName: 'Mini Universe',
  tagline: '生活是一场温柔的实验',
  avatar: '/avatar.svg',

  hero: {
    greeting: '你好，',
    typed: ['我是一个爱发呆的人。', '我喜欢写代码、拍照片。', '我相信生活有诗意。'],
    intro: '欢迎来到我的小宇宙 · 用文字与图像记录所遇所感。',
  },

  about: {
    title: '关于我',
    subtitle: 'About Me',
    paragraphs: [
      '我是一个住在城市边缘的小角色，白天写代码，晚上读读书、看看电影。喜欢把日子过得慢一点，把细节看得清一点。',
      '相信好奇心是最好的伙伴，也相信温柔比锋利更有力量。希望用这个小宇宙，把日常里的小光亮收集起来，分享给同样在路上的人。',
    ],
    stats: [
      { label: '坐标', value: '杭州', icon: 'MapPin' },
      { label: '职业', value: '前端开发', icon: 'Code2' },
      { label: '生日', value: '夏天的雨季', icon: 'Cake' },
      { label: '座右铭', value: '保持好奇 · 保持柔软', icon: 'Sparkles' },
    ],
  },

  skills: {
    title: '一些手艺',
    subtitle: 'What I do',
    items: [
      { name: 'React', level: 90, category: 'dev', icon: 'Code', color: 'coral' },
      { name: 'TypeScript', level: 80, category: 'dev', icon: 'FileCode', color: 'sky' },
      { name: 'CSS / 动画', level: 88, category: 'dev', icon: 'Palette', color: 'mint' },
      { name: 'Node.js', level: 70, category: 'dev', icon: 'Server', color: 'gold' },
      { name: '摄影', level: 75, category: 'life', icon: 'Camera', color: 'lavender' },
      { name: 'UI 设计', level: 65, category: 'design', icon: 'Brush', color: 'coral' },
      { name: '写作', level: 78, category: 'life', icon: 'PenTool', color: 'mint' },
      { name: '咖啡冲煮', level: 82, category: 'life', icon: 'Coffee', color: 'gold' },
    ],
    categories: {
      dev: '开发',
      design: '设计',
      life: '生活',
    },
  },

  timeline: {
    title: '一路走来',
    subtitle: 'My Journey',
    events: [
      {
        year: '2018',
        title: '走进大学',
        desc: '第一次离开家乡，遇见了一群同样发光的人。',
        icon: 'GraduationCap',
        color: 'coral',
      },
      {
        year: '2020',
        title: '第一个网页',
        desc: '用 HTML 和 CSS 拼出了第一个属于自己的小站。',
        icon: 'Globe',
        color: 'mint',
      },
      {
        year: '2022',
        title: '入行前端',
        desc: '加入一家温暖的小团队，开始把代码写成日常。',
        icon: 'Briefcase',
        color: 'gold',
      },
      {
        year: '2024',
        title: '开始记录',
        desc: '用相机和文字，把流过的光收集起来。',
        icon: 'Camera',
        color: 'sky',
      },
      {
        year: '今天',
        title: '继续前行',
        desc: '把好奇心当地图，把温柔当指南针。',
        icon: 'Compass',
        color: 'lavender',
      },
    ],
  },

  interests: {
    title: '一些喜欢',
    subtitle: 'Things I love',
    items: [
      { emoji: '📷', title: '摄影', desc: '光与影是温柔的语言', color: 'coral' },
      { emoji: '📖', title: '读书', desc: '在文字里看见另一个世界', color: 'mint' },
      { emoji: '☕', title: '咖啡', desc: '一杯手冲是一日开始', color: 'gold' },
      { emoji: '🎵', title: '音乐', desc: '从民谣到爵士都喜欢', color: 'sky' },
      { emoji: '🌿', title: '植物', desc: '阳台上养了一群小绿', color: 'lavender' },
      { emoji: '🚶', title: '散步', desc: '走路是最便宜的诗', color: 'coral' },
    ],
  },

  contact: {
    title: '想认识我？',
    subtitle: "Let's connect",
    intro: '欢迎在任何平台找到我，或者直接发邮件聊聊',
    links: [
      { type: 'email', label: '邮箱', value: 'hello@example.com', href: 'mailto:hello@example.com', icon: 'Mail' },
      { type: 'github', label: 'GitHub', value: '@yourname', href: 'https://github.com/yourname', icon: 'Github' },
      { type: 'twitter', label: 'X / Twitter', value: '@yourname', href: 'https://x.com/yourname', icon: 'Sparkles' },
      { type: 'weibo', label: '微博', value: '@小宇宙', href: 'https://weibo.com/yourname', icon: 'AtSign' },
      { type: 'rss', label: '订阅', value: 'RSS', href: '/rss.xml', icon: 'Rss' },
    ],
    closing: '期待与你的相遇 ✨',
  },

  projects: {
    title: '做过的事',
    subtitle: 'Projects',
    items: [
      {
        name: '端午文化站',
        desc: '用 React 做的端午节文化主题站，有龙舟游戏、香囊 DIY、祝福贺卡。',
        tags: ['React', 'Vite', 'framer-motion', 'i18n'],
        link: 'https://example.com',
        color: 'coral',
      },
      {
        name: '个人博客系统',
        desc: '基于 Markdown 的博客，支持暗色模式和 RSS 订阅。',
        tags: ['Vue', 'Markdown', 'RSS'],
        link: 'https://example.com',
        color: 'mint',
      },
      {
        name: '摄影作品集',
        desc: '展示风光和人物的摄影画廊，瀑布流布局。',
        tags: ['摄影', 'CSS Grid', 'Lightbox'],
        link: 'https://example.com',
        color: 'gold',
      },
      {
        name: '手冲咖啡笔记',
        desc: '记录每次冲煮的参数和风味感受。',
        tags: ['笔记', '数据库', '图表'],
        link: 'https://example.com',
        color: 'lavender',
      },
    ],
  },
}
