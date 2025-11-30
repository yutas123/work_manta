<script setup>
import OfficialBadgeGoogle from '@/assets/images/officialBadge_Google.png'
const props = defineProps({
  link: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <a :href="props.link">
    <img :src="OfficialBadgeGoogle" alt="GooglePlayバッジ" />
  </a>
</template>
