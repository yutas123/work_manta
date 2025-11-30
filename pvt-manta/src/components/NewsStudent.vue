<script setup>
const props = defineProps({
  name: {
    type: String,
    required: true,
  },
  color: {
    type: String,
    default: '#0072D3',
  },
})
</script>
<template>
  <div class="d-flex align-center ga-1">
    <span class="newsStudent__color" :style="{ backgroundColor: props.color }"></span>
    <span class="newsStudent__name">{{ props.name }}</span>
  </div>
</template>
<style lang="scss" scoped>
.newsStudent {
  &__color {
    display: inline-block;
    width: 12px;
    height: 12px;
    border-radius: 100%;
  }
  &__name {
    @include font-label-small-2;
    color: $color-primary;
  }
}
</style>
