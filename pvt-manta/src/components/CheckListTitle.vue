<script setup>
import RequiredMark from './RequiredMark.vue'

const props = defineProps({
  title: {
    type: String,
    defalt: '',
  },
  label: {
    type: String,
    defalt: '',
  },
  isRequiredMark: {
    type: Boolean,
    default: false,
  },
})
</script>
<template>
  <template v-if="props.title">
    <div class="title">
      <span>{{ props.title }}</span>
      <RequiredMark :isRequiredMark="props.isRequiredMark" />
    </div>
  </template>
</template>

<style lang="scss" scoped>
.title {
  display: flex;
  color: $color-gray-900-primary;
  @include font-label-large;
}
</style>
