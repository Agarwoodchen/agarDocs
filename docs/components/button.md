# Button 按钮

常用操作按钮，支持多种类型、尺寸、状态与图标插槽。

## 基础用法

<BlackBox>
  <ClientOnly>
  <agar-button type="success">成功</agar-button>
  <agar-button type="warning">警告</agar-button>
  </ClientOnly>
</BlackBox>

```vue
<template>
  <agar-button type="success">成功</agar-button>
  <agar-button type="warning">警告</agar-button>
</template>
```

---

## 按钮类型

<BlackBox>
  <ClientOnly>
  <agar-button type="primary">主要按钮</agar-button>
  <agar-button type="success">成功按钮</agar-button>
  <agar-button type="warning">警告按钮</agar-button>
  <agar-button type="danger">危险按钮</agar-button>
  <agar-button type="info">信息按钮</agar-button>
  <agar-button text >文字按钮</agar-button>
  <agar-button link >链接按钮</agar-button>
</ClientOnly>

</BlackBox>

```vue
<template>
  <agar-button type="primary">主要按钮</agar-button>
  <agar-button type="success">成功按钮</agar-button>
  <agar-button type="warning">警告按钮</agar-button>
  <agar-button type="danger">危险按钮</agar-button>
  <agar-button type="info">信息按钮</agar-button>
  <agar-button text>文字按钮</agar-button>
  <agar-button link>链接按钮</agar-button>
</template>
```

---

## 禁用状态

<BlackBox>
<ClientOnly>
  <agar-button disabled>禁用按钮</agar-button>
  <agar-button type="primary" disabled>禁用按钮</agar-button>
</ClientOnly>

</BlackBox>

```vue
<template>
  <agar-button disabled>禁用按钮</agar-button>
  <agar-button type="primary" disabled>禁用按钮</agar-button>
</template>
```

---

## 加载中

<BlackBox>
<ClientOnly>
  <agar-button loading>加载中</agar-button>
</ClientOnly>

</BlackBox>

```vue
<template>
  <agar-button loading>加载中</agar-button>
</template>
```

支持自定义 loading 插槽：

<BlackBox>
<ClientOnly>
  <agar-button loading>
    <template #loading>🔄加载中...</template>
  </agar-button>
</ClientOnly>
</BlackBox>
```vue
<template>
  <agar-button loading>
    <template #loading>🔄加载中...</template>
  </agar-button>
</template>
```

---

## 尺寸

<BlackBox>
<ClientOnly>
  <agar-button size="small">小按钮</agar-button>
  <agar-button size="medium">中按钮</agar-button>
  <agar-button size="large">大按钮</agar-button>
</ClientOnly>

</BlackBox>

```vue
<template>
  <agar-button size="small">小按钮</agar-button>
  <agar-button size="medium">中按钮</agar-button>
  <agar-button size="large">大按钮</agar-button>
</template>
```

---

## 圆角 & 圆形

<BlackBox>
<ClientOnly>
  <agar-button round>圆角按钮</agar-button>
  <agar-button circle>
    <template #icon>❤️</template>
  </agar-button>
</ClientOnly>

</BlackBox>

```vue
<template>
  <agar-button round>圆角按钮</agar-button>
  <agar-button circle>
    <template #icon>❤️</template>
  </agar-button>
</template>
```

---

## 块级按钮

<BlackBox>
<ClientOnly>
  <agar-button block type="primary">块级按钮</agar-button>
</ClientOnly>
</BlackBox>

```vue
<template>
  <agar-button block type="primary">块级按钮</agar-button>
</template>
```

---

## 边框按钮

<BlackBox>
<ClientOnly>
  <agar-button border type="primary">边框按钮</agar-button>
</ClientOnly>

</BlackBox>
```vue
<template>
  <agar-button border type="primary">边框按钮</agar-button>
</template>
```

---

## 插槽

| 插槽名  | 说明           |
| ------- | -------------- |
| default | 按钮文字内容   |
| icon    | 图标插槽       |
| loading | 自定义 loading |

---

## Props

| 名称       | 类型      | 默认值      | 可选值                                                                        |
| ---------- | --------- | ----------- | ----------------------------------------------------------------------------- |
| `type`     | `string`  | `"default"` | `"default"` / `"primary"` / `"success"` / `"danger"` / `"warning"` / `"info"` |
| `size`     | `string`  | `"medium"`  | `"small"` / `"medium"` / `"large"`                                            |
| `disabled` | `boolean` | `false`     | `true` / `false`                                                              |
| `loading`  | `boolean` | `false`     | `true` / `false`                                                              |
| `round`    | `boolean` | `false`     | `true` / `false`                                                              |
| `circle`   | `boolean` | `false`     | `true` / `false`                                                              |
| `block`    | `boolean` | `false`     | `true` / `false`                                                              |
| `text`     | `boolean` | `false`     | `true` / `false`                                                              |
| `link`     | `boolean` | `false`     | `true` / `false`                                                              |
| `border`   | `boolean` | `false`     | `true` / `false`                                                              |

---

## 事件

| 事件名  | 说明         |
| ------- | ------------ |
| `click` | 按钮点击事件 |
