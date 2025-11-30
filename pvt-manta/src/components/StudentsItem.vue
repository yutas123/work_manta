<script setup>
import ColorIcon from './ColorIcon.vue'
import StudentLabel from './StudentLabel.vue'

const props = defineProps({
  name: {
    type: String,
    required: true,
  },
  color: {
    type: String,
    default: '#0072D3',
  },
  selected: {
    type: Boolean,
    default: false,
  },
  count: {
    type: Number,
    required: false,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <button class="studentsItem" :class="{ selected: props.selected, disabled: props.disabled }" :disabled="disabled">
    <ColorIcon :color="props.color" size="16" />
    <span class="studentsItem__name">{{ props.name }}</span>
    <StudentLabel :count="props.count" />
  </button>
</template>

<style lang="scss" scoped>
.studentsItem {
  display: flex;
  align-items: center;
  width: 100%;
  height: 56px;
  padding: 20px;
  gap: 0 12px;
  transition: all 0.2s ease;
  &:hover {
    background-color: $color-primary-50;
  }
  &:focus {
    background-color: $color-primary-100;
  }
  &__name {
    margin-right: auto;
    @include font-body-medium;
    color: $color-gray-800;
  }
}
.selected {
  background-color: $color-primary-100;
  .studentsItem__name {
    @include font-body-medium-2;
    color: $color-primary;
  }
}
.disabled {
  &:hover,
  &:focus {
    background-color: transparent;
  }
  .studentsItem__name {
    color: $color-gray-300-disabled;
  }
}
</style>
