# 🚀 Agar UI 使用指南

Agar UI 是一套基于 Vue 3 的现代化组件库，专注于简洁、轻量和开发体验。

## 📦 安装组件库

使用 `npm`、`yarn` 或 `pnpm` 安装：

```bash
npm install @agarwoodchen/agar-ui
# 或
yarn add @agarwoodchen/agar-ui
# 或
pnpm add @agarwoodchen/agar-ui
```

---

## ⚙️ 使用方式

### 1. 在入口文件中引入并注册组件库

```ts
// main.ts 或 main.js
import { createApp } from "vue";
import App from "./App.vue";

// 👇 引入 Agar UI 组件库及其样式
import AgarUI from "@agarwoodchen/agar-ui";
import "@agarwoodchen/agar-ui/style.css";

const app = createApp(App);

app.use(AgarUI); // 注册组件库
app.mount("#app");
```

---

### 2. 在组件中使用

```vue
<template>
  <agar-button type="default">默认按钮</agar-button>
  <agar-button type="primary">主要按钮</agar-button>
  <agar-input v-model="input" placeholder="请输入内容" clearable />
</template>

<script setup>
import { ref } from "vue";

const input = ref("");
</script>
```

---

## 🧩 常用组件示例

### 🔘 Button 按钮

```vue
<agar-button type="primary" size="large">提交</agar-button>
<agar-button type="danger" round>删除</agar-button>
<agar-button loading>加载中</agar-button>
```

### ✏️ Input 输入框

```vue
<agar-input v-model="value" placeholder="请输入用户名" clearable />
<agar-input type="password" show-password />
```

---

## ✅ 支持特性

- ✔️ Vue 3 全量支持（Composition API）
- ✔️ TypeScript 类型提示
- ✔️ 插槽 + Props 灵活扩展
- ✔️ 内置动画、状态切换、图标支持
- ✔️ 暗色模式适配

---

## 📚 更多文档

> 正在建设中……敬请期待文档站点，或查看源码了解更多组件用法。

---

## 🧾 License

MIT © 2025 [@agarwoodchen](https://github.com/agarwoodchen)

---
