<script setup>
import IconContainer from './IconContainer.vue'

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  external: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <div class="drawerMenuItem">
    <span class="title">{{ props.title }}</span>
    <IconContainer :type="external ? 'openInNew' : 'arrowRight'" color="gray500_placeholder" />
  </div>
</template>

<style lang="scss" scoped>
.drawerMenuItem {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  width: 100%;
  border-bottom: 1px solid $color-gray-300-disabled;
  color: $color-gray-900-primary;
  cursor: pointer;
  .title {
    @include font-body-small;
  }
}
</style>
