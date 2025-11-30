<script setup>
import IconContainer from '@/components/IconContainer.vue'

const props = defineProps({
  isIcon: {
    type: Boolean,
    required: true,
  },
  message: {
    type: String,
    default: '',
  },
  description: {
    type: String,
    default: '',
  },
  isBgColor: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <div
    :class="[
      'alert',
      isBgColor ? 'has-bg' : 'no-bg',
      { 'with-description': description },
      { 'only-description': !isIcon },
    ]"
  >
    <template v-if="isIcon">
      <IconContainer type="attention" color="attention" size="20" class="icon" />
      <div class="alert__wrapper">
        <template v-if="props.message">
          <span class="message">{{ props.message }}</span>
          <span v-if="props.description" class="description description--normal">{{ props.description }}</span>
        </template>
      </div>
    </template>
    <template v-else>
      <div class="description description--long">{{ props.description }}</div>
    </template>
  </div>
</template>

<style lang="scss" scoped>
.alert {
  min-height: 50px;
  width: 100%;
  display: flex;
  border-radius: 8px;
  padding: 14px 16px;
  &.has-bg {
    background-color: $color-attention_bg;
  }
  &.no-bg {
    background-color: transparent;
  }
  &.with-description {
    min-height: 71px;
  }
  &.only-description {
    padding: 14px 16px;
  }
  .icon {
    margin-right: 8px;
  }
  &__wrapper {
    color: $color-attention;
    display: flex;
    flex-direction: column;
    .message {
      @include font-label-large-2;
    }
  }
  .description {
    white-space: pre-wrap;
    &--normal {
      @include font-label-small;
    }
    &--long {
      color: $color-attention;
      @include font-label-large;
    }
  }
}
</style>
