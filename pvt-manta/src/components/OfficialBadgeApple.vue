<script setup>
import OfficialBadgeApple from '@/assets/images/officialBadge_Apple.png'
const props = defineProps({
  link: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <a :href="props.link">
    <img :src="OfficialBadgeApple" alt="AppStoreバッジ" />
  </a>
</template>
