# Accordion 手风琴

用于展示可折叠的内容区域，支持单选/多选模式、动画效果、自定义插槽等功能。

<script setup>
import { ref } from 'vue'

const basic = ref(0)
const multiple = ref([0, 2])
const disabled = ref(null)
const small = ref(null)
const medium = ref(null)
const large = ref(null)
const rounded = ref(null)
const noBorder = ref(null)
const custom = ref(0)

const basicItems = [
  { title: '什么是Vue.js？', content: 'Vue.js是一套用于构建用户界面的渐进式JavaScript框架。' },
  { title: 'Vue的核心特性', content: '响应式数据绑定、组件化开发、虚拟DOM等特性，使开发更高效。' },
  { title: 'Vue 3的新特性', content: 'Composition API、更好的性能、更小的包体积等众多改进。' }
]

const disabledItems = [
  { title: '正常项目', content: '这是一个正常可以点击的项目。' },
  { title: '禁用项目', content: '这个项目被禁用了，无法点击。', disabled: true },
  { title: '另一个正常项目', content: '这又是一个正常的项目。' }
]
</script>

---

## 基础用法

最常见的手风琴展示方式，默认为单选模式（手风琴模式）。

<BlackBox>
  <ClientOnly>
    <agar-accordion v-model="basic" :items="basicItems" />
  </ClientOnly>
</BlackBox>

```vue
<template>
  <agar-accordion v-model="basic" :items="basicItems" />
</template>

<script setup>
import { ref } from "vue";
const basic = ref(0);
const basicItems = [
  {
    title: "什么是Vue.js？",
    content: "Vue.js是一套用于构建用户界面的渐进式JavaScript框架。",
  },
  {
    title: "Vue的核心特性",
    content: "响应式数据绑定、组件化开发、虚拟DOM等特性，使开发更高效。",
  },
  {
    title: "Vue 3的新特性",
    content: "Composition API、更好的性能、更小的包体积等众多改进。",
  },
];
</script>
```

---

## 多选模式

设置 `accordion` 为 `false` 可开启多选模式，允许同时展开多个面板。

<BlackBox>
  <ClientOnly>
    <agar-accordion v-model="multiple" :items="basicItems" :accordion="false" />
  </ClientOnly>
</BlackBox>

```vue
<agar-accordion v-model="multiple" :items="basicItems" :accordion="false" />
```

---

## 禁用状态

整体禁用或单个面板禁用，适用于权限控制或只读状态。

<BlackBox>
  <ClientOnly>
    <agar-accordion v-model="disabled" :items="disabledItems" />
  </ClientOnly>
</BlackBox>

```vue
<template>
  <agar-accordion v-model="disabled" :items="disabledItems" />
</template>

<script setup>
const disabledItems = [
  { title: "正常项目", content: "这是一个正常可以点击的项目。" },
  {
    title: "禁用项目",
    content: "这个项目被禁用了，无法点击。",
    disabled: true,
  },
  { title: "另一个正常项目", content: "这又是一个正常的项目。" },
];
</script>
```

---

## 不同尺寸

提供 `small` / `medium` / `large` 三种尺寸，适应不同场景布局需求。

<BlackBox>
  <ClientOnly>
    <agar-accordion v-model="small" :items="basicItems" size="small" />
    <agar-accordion v-model="medium" :items="basicItems" size="medium" />
    <agar-accordion v-model="large" :items="basicItems" size="large" />
  </ClientOnly>
</BlackBox>

```vue
<agar-accordion v-model="small" :items="basicItems" size="small" />
<agar-accordion v-model="medium" :items="basicItems" size="medium" />
<agar-accordion v-model="large" :items="basicItems" size="large" />
```

---

## 圆角样式

通过 `round` 展示圆角 UI 风格，提供更现代的视觉效果。

<BlackBox>
  <ClientOnly>
    <agar-accordion v-model="rounded" :items="basicItems" round />
  </ClientOnly>
</BlackBox>

```vue
<agar-accordion v-model="rounded" :items="basicItems" round />
```

---

## 无边框样式

设置 `border` 为 `false` 可隐藏边框，适用于简洁的设计风格。

<BlackBox>
  <ClientOnly>
    <agar-accordion v-model="noBorder" :items="basicItems" :border="false" />
  </ClientOnly>
</BlackBox>

```vue
<agar-accordion v-model="noBorder" :items="basicItems" :border="false" />
```

---

## 自定义插槽

支持自定义标题、内容和前缀区域，满足复杂展示需求。

<BlackBox>
  <ClientOnly>
    <agar-accordion v-model="custom" :items="basicItems">
      <template #prefix="{ item, index }">
        <span style="margin-right: 8px;">{{ index + 1 }}.</span>
      </template>
      <template #title="{ item, index }">
        <span style="color: #667eea; font-weight: bold;">🎯 {{ item.title }}</span>
      </template>
      <template #content="{ item, index }">
        <div style="padding: 12px; background: rgba(102, 126, 234, 0.1); border-radius: 6px; margin: 8px 0;">
          <p style="margin: 0; color: #333;">{{ item.content }}</p>
          <button 
            @click="() => alert('点击了第' + (index + 1) + '个按钮')"
            style="margin-top: 8px; padding: 4px 12px; background: #667eea; color: white; border: none; border-radius: 4px; cursor: pointer;"
          >
            操作按钮
          </button>
        </div>
      </template>
    </agar-accordion>
  </ClientOnly>
</BlackBox>

```vue
<agar-accordion v-model="custom" :items="basicItems">
  <template #prefix="{ item, index }">
    <span style="margin-right: 8px;">{{ index + 1 }}.</span>
  </template>
  <template #title="{ item, index }">
    <span style="color: #667eea; font-weight: bold;">🎯 {{ item.title }}</span>
  </template>
  <template #content="{ item, index }">
    <div style="padding: 12px; background: rgba(102, 126, 234, 0.1); border-radius: 6px;">
      <p>{{ item.content }}</p>
      <button @click="handleClick(index)">操作按钮</button>
    </div>
  </template>
</agar-accordion>
```

---

## Props 属性

| 属性名       | 类型                                                            | 默认值     | 说明                           |
| ------------ | --------------------------------------------------------------- | ---------- | ------------------------------ |
| `modelValue` | `string \| number \| Array<string \| number>`                   | `null`     | 绑定的激活值（使用 v-model）   |
| `items`      | `Array<{ title: string, content: string, disabled?: boolean }>` | `[]`       | 手风琴面板数据列表             |
| `accordion`  | `boolean`                                                       | `true`     | 是否手风琴模式（只能展开一个） |
| `size`       | `'small' \| 'medium' \| 'large'`                                | `'medium'` | 控制尺寸                       |
| `disabled`   | `boolean`                                                       | `false`    | 是否整体禁用                   |
| `border`     | `boolean`                                                       | `true`     | 是否显示边框                   |
| `round`      | `boolean`                                                       | `false`    | 是否圆角样式                   |

---

## Events 事件

| 事件名              | 说明                 | 回调参数                         |
| ------------------- | -------------------- | -------------------------------- |
| `update:modelValue` | 绑定值更新           | `(value: string\|number\|Array)` |
| `change`            | 面板展开状态变化触发 | `(value: string\|number\|Array)` |

---

## 插槽 Slots

| 插槽名    | 说明           | 作用域参数                        |
| --------- | -------------- | --------------------------------- |
| `prefix`  | 自定义前缀区域 | `{ item: Object, index: number }` |
| `title`   | 自定义标题内容 | `{ item: Object, index: number }` |
| `content` | 自定义面板内容 | `{ item: Object, index: number }` |

---

## 数据结构

### Items 数组格式

```typescript
interface AccordionItem {
  title: string; // 面板标题
  content: string; // 面板内容
  disabled?: boolean; // 是否禁用该面板（可选）
}
```

### 示例数据

```javascript
const items = [
  { title: "面板1", content: "这是面板1的内容" },
  { title: "面板2", content: "这是面板2的内容", disabled: true },
  { title: "面板3", content: "这是面板3的内容" },
];
```

---

## 功能说明总结

- **手风琴模式**：单选模式，同时只能展开一个面板，适用于节省空间。
- **多选模式**：可同时展开多个面板，适用于对比查看内容。
- **流畅动画**：展开收起使用高性能 CSS 动画，视觉体验流畅。
- **禁用控制**：支持整体禁用或单个面板禁用。
- **尺寸适配**：三种尺寸适应不同设计需求。
- **样式定制**：圆角、边框等样式选项。
- **插槽扩展**：支持完全自定义标题和内容展示。
- **响应式数据**：完整的 v-model 支持和事件机制。

---

## 注意事项

1. **数据格式**：确保 `items` 数组中每个对象都包含 `title` 和 `content` 字段。
2. **v-model 值**：单选模式传入数字/字符串，多选模式传入数组。
3. **动画性能**：组件使用 CSS 动画，在大量面板时仍保持良好性能。
4. **插槽作用域**：使用插槽时可通过作用域参数获取当前项数据和索引。
