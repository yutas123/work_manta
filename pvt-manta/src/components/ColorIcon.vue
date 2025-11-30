<script setup>
import { computed } from 'vue'
import sakura from '@/assets/images/sakura_white.png'
const props = defineProps({
  color: {
    type: String,
    required: false,
  },
  size: {
    type: [Number, String],
    required: false,
  },
  hasLogo: {
    type: Boolean,
    default: false,
  },
})

const style = computed(() => {
  const styleObj = {
    backgroundColor: props.color,
  }
  if (props.size && !props.hasLogo) {
    styleObj.width = `${props.size}px`
    styleObj.height = `${props.size}px`
  }
  return styleObj
})
</script>

<template>
  <div class="colorIcon" :style>
    <div class="colorIcon__logo">
      <img :src="sakura" v-if="props.hasLogo" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.colorIcon {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 100%;
  background-color: $color-primary;
  &__logo {
    flex: 0 0 24px;
    width: 20px;
    height: 20px;
    & > img {
      width: 100%;
      height: 100%;
    }
  }
}
</style>
