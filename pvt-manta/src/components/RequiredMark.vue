<script setup>
import RequiredMark from '@/assets/images/requiredMark.svg?url'
const props = defineProps({
  isRequiredMark: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <img v-if="props.isRequiredMark" :src="RequiredMark" alt="必須マーク" class="mb-auto" />
</template>
