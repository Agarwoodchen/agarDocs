当然，下面是一个完整、可运行的 VitePress 文档页面示例，展示了 `Input 输入框` 组件的所有常见用法，并用你自定义的 `<BlackBox>` 组件进行包裹展示，**包含 `<script setup>` 中的响应式变量声明**：

---

### 📄 `input.md`

````md
# Input 输入框

用于接收用户输入信息，支持文本、密码、清空、状态等多种功能。

<script setup>
import { ref } from 'vue'

const input1 = ref('')
const s1 = ref('')
const s2 = ref('')
const s3 = ref('')
const disabledInput = ref('')
const readonlyInput = ref('只读内容')
const email = ref('')
const clearText = ref('可清空内容')
const password = ref('')
const loadingInput = ref('')
const successInput = ref('')
const errorInput = ref('')
const warningInput = ref('')
</script>

---

## 基础用法

<BlackBox>
  <ClientOnly>
    <agar-input v-model="input1" placeholder="请输入内容" />
  </ClientOnly>
</BlackBox>

```vue
<template>
  <agar-input v-model="text" placeholder="请输入内容" />
</template>

<script setup>
import { ref } from "vue";
const text = ref("");
</script>
```
````

---

## 不同尺寸

<BlackBox>
  <ClientOnly>
    <agar-input v-model="s1" size="small" placeholder="小" />
    <agar-input v-model="s2" size="medium" placeholder="中" />
    <agar-input v-model="s3" size="large" placeholder="大" />
  </ClientOnly>
</BlackBox>

```vue
<template>
  <agar-input v-model="s1" size="small" placeholder="小" />
  <agar-input v-model="s2" size="medium" placeholder="中" />
  <agar-input v-model="s3" size="large" placeholder="大" />
</template>

<script setup>
import { ref } from "vue";
const s1 = ref("");
const s2 = ref("");
const s3 = ref("");
</script>
```

---

## 禁用 & 只读

<BlackBox>
  <ClientOnly>
    <agar-input v-model="disabledInput" disabled placeholder="禁用状态" />
    <agar-input v-model="readonlyInput" readonly placeholder="只读状态" />
  </ClientOnly>
</BlackBox>

---

## 带前缀/后缀

<BlackBox>
  <ClientOnly>
    <agar-input v-model="email">
      <template #prefix>@</template>
      <template #suffix>.com</template>
    </agar-input>
  </ClientOnly>
</BlackBox>

---

## 可清空

<BlackBox>
  <ClientOnly>
    <agar-input v-model="clearText" clearable placeholder="可清空输入框" />
  </ClientOnly>
</BlackBox>

---

## 密码切换

<BlackBox>
  <ClientOnly>
    <agar-input
      v-model="password"
      type="password"
      showPassword
      placeholder="请输入密码"
    />
  </ClientOnly>
</BlackBox>

<script setup>
import { ref } from 'vue'

const input1 = ref('')
const s1 = ref('')
const s2 = ref('')
const s3 = ref('')
const disabledInput = ref('')
const readonlyInput = ref('只读内容')
const email = ref('')
const clearText = ref('可清空内容')
const password = ref('')
const loadingInput = ref('')
const successInput = ref('')
const errorInput = ref('')
const warningInput = ref('')
</script>

---

## 加载状态

<BlackBox>
  <ClientOnly>
    <agar-input v-model="loadingInput" loading placeholder="加载中..." />
  </ClientOnly>
</BlackBox>

---

## 输入状态

<BlackBox>
  <ClientOnly>
    <agar-input v-model="successInput" status="success" placeholder="成功状态" />
    <agar-input v-model="errorInput" status="error" placeholder="错误状态" />
    <agar-input v-model="warningInput" status="warning" placeholder="警告状态" />
  </ClientOnly>
</BlackBox>

---

## Props 属性

| 参数           | 说明                                | 类型      | 默认值     | 可选值                                               |
| -------------- | ----------------------------------- | --------- | ---------- | ---------------------------------------------------- |
| `modelValue`   | 输入框的绑定值                      | `string`  | `''`       | —                                                    |
| `type`         | 输入框类型                          | `string`  | `'text'`   | `'text'` / `'password'` / `'email'` 等 HTML 支持类型 |
| `size`         | 尺寸大小                            | `string`  | `'medium'` | `'small'` / `'medium'` / `'large'`                   |
| `placeholder`  | 占位符提示文本                      | `string`  | `-`        | —                                                    |
| `disabled`     | 是否禁用                            | `boolean` | `false`    | `true` / `false`                                     |
| `readonly`     | 是否只读                            | `boolean` | `false`    | `true` / `false`                                     |
| `block`        | 是否为块级元素，宽度占满父容器      | `boolean` | `false`    | `true` / `false`                                     |
| `round`        | 是否为圆角样式                      | `boolean` | `false`    | `true` / `false`                                     |
| `clearable`    | 是否显示清空按钮                    | `boolean` | `false`    | `true` / `false`                                     |
| `showPassword` | 是否显示密码切换按钮                | `boolean` | `false`    | `true` / `false`                                     |
| `loading`      | 是否处于加载状态，显示 loading 图标 | `boolean` | `false`    | `true` / `false`                                     |
| `focus`        | 是否自动获取焦点                    | `boolean` | `false`    | `true` / `false`                                     |
| `status`       | 输入框状态样式                      | `string`  | `-`        | `'success'` / `'error'` / `'warning'`                |

---

## Events 事件

| 事件名              | 说明           | 回调参数          |
| ------------------- | -------------- | ----------------- |
| `update:modelValue` | 绑定值更新     | `(value: string)` |
| `focus`             | 聚焦事件       | `FocusEvent`      |
| `blur`              | 失焦事件       | `FocusEvent`      |
| `clear`             | 点击清除按钮时 | `()`              |

---
