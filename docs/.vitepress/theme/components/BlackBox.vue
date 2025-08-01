<template>
  <div class="black-box">
    <slot />
  </div>
</template>

<style scoped>
.black-box {
  background-color: #000;
  color: #fff;
  border: 1px solid #444;
  border-radius: 8px;
  padding: 16px;
  margin: 16px 0;
  font-size: 14px;
  line-height: 1.6;
  min-height: 200px;

  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;

  /* ✅ 新增：子元素一行放不下时自动换行 */
  flex-wrap: wrap;
}
</style>
