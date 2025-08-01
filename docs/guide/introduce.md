# 🧩 Agar UI · 一个简洁高效的 Vue 3 组件库

> 一套现代、轻量、灵活的 UI 组件库，专为 Vue 3 打造，支持 TypeScript、暗黑模式、主题扩展。

<p align="center">
  <img src="../images/logo/logo.png" alt="Agar UI" height="100" />
</p>

<p align="center">
  <b>轻量 | 可定制 | 插槽丰富 | 动效流畅</b>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@agarwoodchen/agar-ui" target="_blank">
    <img src="https://img.shields.io/npm/v/@agarwoodchen/agar-ui.svg?style=flat&color=blue" />
  </a>
  <a href="https://github.com/agarwoodchen/agar-ui" target="_blank">
    <img src="https://img.shields.io/github/stars/agarwoodchen/agar-ui?style=social" />
  </a>
</p>

---

## 🚀 快速开始

### 安装

```bash
npm install @agarwoodchen/agar-ui
```

### 注册使用

```ts
import { createApp } from "vue";
import App from "./App.vue";

import AgarUI from "@agarwoodchen/agar-ui";
import "@agarwoodchen/agar-ui/style.css";

createApp(App).use(AgarUI).mount("#app");
```

---

## 🔧 组件示例预览

### Button 按钮

```vue
<agar-button type="primary">主要按钮</agar-button>
<agar-button type="danger" round>危险按钮</agar-button>
<agar-button loading>加载中</agar-button>
```

### Input 输入框

```vue
<agar-input v-model="username" placeholder="请输入用户名" clearable />
<agar-input type="password" show-password />
```

---

## ✨ 特性一览

| 特性                | 描述                                          |
| ------------------- | --------------------------------------------- |
| 🧩 组件丰富         | 已实现按钮、输入框、弹窗等常用组件            |
| 🌗 暗黑模式         | 自动适配系统主题或手动切换                    |
| 🎨 可定制主题       | 支持修改按钮色、字体、尺寸等                  |
| ⚡️ TypeScript 支持 | 全组件类型友好，提示智能                      |
| 🧱 插槽灵活         | 支持 prefix / suffix / icon / loading 等 slot |
| 🎬 轻量动效         | 按钮点击、输入框切换等内置动画                |

---

## 📚 文档导航

- [📦 快速开始](/quick-start/install)
- [🎨 主题定制](/quick-start/theme)
- [🌘 暗黑模式](/quick-start/dark-mode)
- [🔘 Button 按钮](/components/button)
- [✏️ Input 输入框](/components/input)

---

## 🖼️ UI 示例截图（建议补图）

你可以在此处插入实际组件的截图，展示样式预览或交互动画。

```
![Agar Button 示例](./assets/preview-button.png)
![Agar Input 示例](./assets/preview-input.png)
```

---

## 📦 NPM

- NPM: [@agarwoodchen/agar-ui](https://www.npmjs.com/package/@agarwoodchen/agar-ui)
- 最新版本：`v1.x`

---

## 🧑‍💻 作者

由 [@agarwoodchen](https://github.com/agarwoodchen) 开发和维护，欢迎 Star 🌟、Issue、PR！

---

## 📄 License

MIT License © 2025-present [@agarwoodchen](https://github.com/agarwoodchen)

---

<style>
img[alt*="Button"], img[alt*="Input"] {
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}
</style>

```

---

```

```

```
