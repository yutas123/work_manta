<script setup>
import { computed } from 'vue'
import IconContainer from './IconContainer.vue'
const props = defineProps({
  type: {
    type: String,
    default: 'elevated',
  },
  size: {
    type: String,
    default: 'large',
  },
  color: {
    type: String,
    default: 'primary',
  },
  label: {
    type: String,
    required: true,
  },
  isLoading: {
    type: Boolean,
    default: false,
  },
  isDisabled: {
    type: Boolean,
    default: false,
  },
  appendIcon: {
    type: String,
  },
  prependIcon: {
    type: String,
  },
})
const bgColor = computed(() => {
  if (props.isLoading || props.isDisabled) {
    return 'gray300_disabled'
  } else {
    return props.color
  }
})
const labelColor = computed(() => {
  if (props.isDisabled) {
    return 'gray500_placeholder'
  } else {
    if (props.type === 'elevated') {
      return 'white'
    } else {
      return bgColor.value
    }
  }
})
</script>

<template>
  <v-btn
    :loading="props.isLoading ? 'gray500_placeholder' : false"
    :variant="props.isLoading || props.isDisabled ? 'elevated' : props.type"
    :color="bgColor"
    :size="props.size"
    :disabled="props.isDisabled"
    :elevation="props.type == 'text' || props.isDisabled ? '0' : '2'"
    class="opacity-100"
    :class="{ 'text-link': props.type === 'text' }"
    :style="{ background: props.type === 'outlined' ? 'white' : '' }"
  >
    <template v-slot:append v-if="props.appendIcon">
      <IconContainer :type="props.appendIcon" :color="labelColor" class="ml-n1" />
    </template>
    <template v-slot:prepend v-if="props.prependIcon">
      <IconContainer
        :type="props.prependIcon"
        :color="labelColor"
        :class="props.type === 'text' && size === 'large' ? 'mr-n2' : 'mr-n1'"
      />
    </template>
    <span :class="['buttonLabel', { 'buttonLabel--large': props.size === 'large' }, `text-${labelColor}`]">
      {{ label }}
    </span>
  </v-btn>
</template>

<style lang="scss" scoped>
.buttonLabel {
  letter-spacing: 0;
  @include font-label-small-2;
  &--large {
    @include font-label-large-2;
  }
}
</style>

<style lang="scss">
.v-btn.text-link:hover {
  &.text-primary {
    color: #328edc !important;

    svg path {
      fill: #328edc !important;
    }
  }

  &.text-attention {
    color: #e73342 !important;

    svg path {
      fill: #e73342 !important;
    }
  }

  .v-btn__overlay {
    display: none !important;
  }

  .v-btn__underlay {
    display: none !important;
  }

  .v-ripple__container {
    display: none !important;
  }
}
</style>
