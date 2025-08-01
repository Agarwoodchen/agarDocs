import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "agarUI",
  description: "An ui",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Examples', link: '../components/markdown-examples.md' },
      { text: '指南', link: '../guide/quick-start.md' },
      { text: '基础组件', link: '../components/button.md' },
      { text: 'Form表单', link: '../components/input.md' },
    ],

    sidebar: [
      {
        text: '指南',
        items: [
          { text: '简介', link: '../guide/introduce.md' },
          { text: '安装', link: '../guide/quick-start.md' }
        ]
      },
      {
        text: 'Examples',
        items: [
          { text: 'Markdown Examples', link: '../components/markdown-examples.md' },
          { text: 'Runtime API Examples', link: '../components/api-examples.md' }
        ]
      },
      {
        text: '基础组件',
        items: [
          { text: 'button', link: '../components/button.md' }
        ]
      },
      {
        text: 'Form表单',
        items: [
          { text: 'input', link: '../components/input.md' },
          { text: 'select', link: '../components/select.md' },
          { text: 'accordion', link: '../components/accordion.md' },
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    ]
  }
})
