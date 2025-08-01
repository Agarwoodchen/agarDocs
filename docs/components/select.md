# Select 选择器

用于从备选项中选择单个值，支持禁用、加载、自定义插槽、提交按钮等。

<script setup>
import { ref } from 'vue'

const selected = ref(null)
const disabledValue = ref(null)
const loadingValue = ref(null)
const small = ref(null)
const medium = ref(null)
const large = ref(null)
const roundValue = ref(null)
const errorStatus = ref(null)
const successStatus = ref(null)
const warningStatus = ref(null)
const submitted = ref(null)
const withIcon = ref(null)

const options = [
  { label: '苹果', value: 'apple' },
  { label: '香蕉', value: 'banana' },
  { label: '橙子', value: 'orange' }
]
</script>

---

## 基础用法

用于最常见的场景，从一组已知选项中选择一个。

<BlackBox>
  <ClientOnly>
    <agar-select v-model="selected" :options="options" placeholder="请选择水果" />
  </ClientOnly>
</BlackBox>

```vue
<template>
  <agar-select v-model="selected" :options="options" placeholder="请选择水果" />
</template>

<script setup>
import { ref } from "vue";
const selected = ref(null);
const options = [
  { label: "苹果", value: "apple" },
  { label: "香蕉", value: "banana" },
  { label: "橙子", value: "orange" },
];
</script>
```

---

## 禁用状态

组件被禁用时不可点击或选择，适用于权限控制或表单只读状态。

<BlackBox>
  <ClientOnly>
    <agar-select v-model="disabledValue" :options="options" disabled />
  </ClientOnly>
</BlackBox>

```vue
<agar-select v-model="disabledValue" :options="options" disabled />
```

---

## 加载状态

用于异步加载数据时阻止用户选择。

<BlackBox>
  <ClientOnly>
    <agar-select v-model="loadingValue" :options="options" loading />
  </ClientOnly>
</BlackBox>

```vue
<agar-select v-model="loadingValue" :options="options" loading />
```

---

## 不同尺寸

提供 `small` / `medium` / `large` 三种尺寸，适应不同场景布局。

<BlackBox>
  <ClientOnly>
    <agar-select v-model="small" :options="options" size="small" />
    <agar-select v-model="medium" :options="options" size="medium" />
    <agar-select v-model="large" :options="options" size="large" />
  </ClientOnly>
</BlackBox>

```vue
<agar-select v-model="small" :options="options" size="small" />
<agar-select v-model="medium" :options="options" size="medium" />
<agar-select v-model="large" :options="options" size="large" />
```

---

## 块级 & 圆角样式

通过 `block` 撑满容器宽度，`round` 可展示圆角 UI 风格。

<BlackBox>
  <ClientOnly>
    <agar-select v-model="roundValue" :options="options" round block />
  </ClientOnly>
</BlackBox>

```vue
<agar-select v-model="roundValue" :options="options" round block />
```

---

## 状态样式

通过 `status` 指定当前输入状态，适用于表单校验。

<BlackBox>
  <ClientOnly>
    <agar-select v-model="successStatus" :options="options" status="success" />
    <agar-select v-model="errorStatus" :options="options" status="error" />
    <agar-select v-model="warningStatus" :options="options" status="warning" />
  </ClientOnly>
</BlackBox>

```vue
<agar-select v-model="successStatus" :options="options" status="success" />
<agar-select v-model="errorStatus" :options="options" status="error" />
<agar-select v-model="warningStatus" :options="options" status="warning" />
```

---

## 提交按钮

开启 `showSubmit` 会在下拉底部展示提交按钮，用于确认操作。

<BlackBox>
  <ClientOnly>
    <agar-select
      v-model="submitted"
      :options="options"
      showSubmit
      submitText="确认选择"
      @submit="val => alert('提交值: ' + val)"
    />
  </ClientOnly>
</BlackBox>

```vue
<agar-select
  v-model="submitted"
  :options="options"
  showSubmit
  submitText="确认选择"
  @submit="(val) => alert('提交值: ' + val)"
/>
```

---

## 自定义插槽（prefix / suffix）

支持在组件前后插入任意内容，如图标、文本。

<BlackBox>
  <ClientOnly>
    <agar-select v-model="withIcon" :options="options">
      <template #prefix>🔍</template>
      <template #suffix>✅</template>
    </agar-select>
  </ClientOnly>
</BlackBox>

```vue
<agar-select v-model="withIcon" :options="options">
  <template #prefix>🔍</template>
  <template #suffix>✅</template>
</agar-select>
```

---

## Props 属性

| 属性名        | 类型                                   | 默认值     | 说明                         |
| ------------- | -------------------------------------- | ---------- | ---------------------------- |
| `modelValue`  | `string \| number \| null`             | `null`     | 绑定的选中值（使用 v-model） |
| `options`     | `Array<{ label: string, value: any }>` | `[]`       | 下拉选项列表                 |
| `placeholder` | `string`                               | `"请选择"` | 占位提示文字                 |
| `disabled`    | `boolean`                              | `false`    | 是否禁用                     |
| `loading`     | `boolean`                              | `false`    | 是否处于加载状态             |
| `size`        | `'small' \| 'medium' \| 'large'`       | `'medium'` | 控制尺寸                     |
| `block`       | `boolean`                              | `false`    | 是否块级（撑满容器宽度）     |
| `round`       | `boolean`                              | `false`    | 是否圆角样式                 |
| `status`      | `'success' \| 'error' \| 'warning'`    | `''`       | 状态样式（成功、错误、警告） |
| `showSubmit`  | `boolean`                              | `false`    | 是否显示提交按钮             |
| `submitText`  | `string`                               | `'提交'`   | 提交按钮文字                 |

---

## Events 事件

| 事件名              | 说明             | 回调参数                  |
| ------------------- | ---------------- | ------------------------- |
| `update:modelValue` | 绑定值更新       | `(value: string\|number)` |
| `change`            | 选择值变化时触发 | `(value: string\|number)` |
| `submit`            | 点击提交按钮触发 | `(value: string\|number)` |

---

## 插槽 Slots

| 插槽名   | 说明           |
| -------- | -------------- |
| `prefix` | 自定义前缀区域 |
| `suffix` | 自定义后缀区域 |

---

## 功能说明总结

- **禁用状态**：防止选择，适用于不可交互场景。
- **加载状态**：数据加载时避免误操作。
- **尺寸设置**：视觉统一与布局适配。
- **圆角/块级样式**：符合 UI 风格要求。
- **状态样式**：用于提示用户当前输入合法性。
- **提交按钮**：支持操作确认场景。
- **插槽扩展**：支持嵌入图标或提示信息。
