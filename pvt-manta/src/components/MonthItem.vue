<script setup>
import IconContainer from './IconContainer.vue'

const props = defineProps({
  month: {
    type: Number,
    required: true,
  },
  selected: {
    type: Boolean,
    default: false,
  },
  year: {
    type: Number,
    required: false,
  },
})
</script>
<template>
  <div class="monthItem" :class="{ 'monthItem--selected': props.selected, 'monthItem--current': props.year }">
    <div class="monthItem__checked">
      <IconContainer type="check" v-if="selected" size="24" />
    </div>
    <div class="monthItem__month">{{ props.month }}月</div>
    <div class="monthItem__year" v-if="props.year">{{ props.year }}</div>
  </div>
</template>
<style lang="scss" scoped>
.monthItem {
  display: flex;
  align-items: center;
  height: 48px;
  padding: 0 24px;
  gap: 0 12px;
  &--selected {
    background-color: $color-primary-100;
  }
  &--current {
    border-bottom: 1px solid $color-gray-300-disabled;
  }
  &__checked {
    width: 24px;
    height: 24px;
  }
  &__month {
    @include font-body-medium-2;
  }
  &__year {
    margin-left: auto;
    @include font-label-small-2;
    color: $color-gray-600;
  }
}
</style>
