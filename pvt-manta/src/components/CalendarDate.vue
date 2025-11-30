<script setup>
import { computed } from 'vue'

const props = defineProps({
  date: {
    type: String,
    required: true,
  },
  day: {
    type: String,
    required: true,
  },
})

const selectedColor = computed(() => {
  if (props.day === '土') {
    return 'primary'
  } else if (props.day === '日') {
    return 'secondary'
  } else {
    return 'gray900_primary'
  }
})
</script>
<template>
  <div class="dateText" :class="`text-${selectedColor}`">{{ props.date }}日({{ props.day }})</div>
</template>

<style scoped lang="scss">
.dateText {
  height: 40px;
  @include font-title-small-2;
}
</style>
