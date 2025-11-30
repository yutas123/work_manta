<script setup>
import sakura from '@/assets/images/sakura_color.png'
import { computed } from 'vue'

const props = defineProps({
  size: {
    type: [Number, String],
    required: false,
  },
})

const style = computed(() => {
  return props.size
    ? {
        width: `${props.size}px`,
        height: `${props.size}px`,
      }
    : null
})
</script>

<template>
  <div class="sakuraIcon" :style>
    <img :src="sakura" alt="さくらアイコン" />
  </div>
</template>

<style lang="scss" scoped>
.sakuraIcon {
  width: 22px;
  height: 22px;
  & > img {
    width: 100%;
    height: 100%;
  }
}
</style>
