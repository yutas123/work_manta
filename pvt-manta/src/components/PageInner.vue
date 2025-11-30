<script setup>
import { ref } from 'vue'
const isAndroidLINEView = ref(false)
if (navigator.userAgent.includes('Line') && navigator.userAgent.includes('Android')) {
  isAndroidLINEView.value = true
}
</script>

<template>
  <div class="pageInner" :style="{ marginBottom: isAndroidLINEView ? '300px' : '0' }">
    <slot></slot>
  </div>
</template>

<style lang="scss" scoped>
.pageInner {
  height: 100%;
  box-sizing: border-box;
  margin: 0 auto;
  @include sp {
    width: 100%;
  }
  @include tb {
    width: 704px;
  }
}
</style>
