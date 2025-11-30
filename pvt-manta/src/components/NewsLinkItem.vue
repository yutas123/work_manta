<script setup>
import IconContainer from './IconContainer.vue'
const props = defineProps({
  label: {
    type: String,
    required: true,
  },
})
</script>
<template>
  <div class="newsLinkItem">
    <IconContainer type="link" size="16" color="gray700_secondary" />
    <span class="newsLinkItem__label">{{ props.label }}</span>
  </div>
</template>

<style lang="scss" scoped>
.newsLinkItem {
  display: flex;
  gap: 4px;
  align-items: center;
  &__label {
    @include font-label-small;
    line-height: 16px;
    color: $color-gray-900-primary;
  }
}
</style>
