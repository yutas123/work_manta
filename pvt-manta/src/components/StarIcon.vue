<script setup>
import IconButton from './IconButton.vue'

const props = defineProps({
  isFilled: {
    type: Boolean,
    default: false,
  },
  size: {
    type: [Number, String],
    default: '32px',
  },
  iconSize: {
    type: [Number, String],
    default: '20px',
  },
})
</script>
<template>
  <IconButton
    :type="props.isFilled ? 'starFilled' : 'starOutline'"
    :size="props.size"
    :icon-size="props.iconSize"
    :color="props.isFilled ? 'orange_mid' : 'gray500_placeholder'"
  />
</template>
