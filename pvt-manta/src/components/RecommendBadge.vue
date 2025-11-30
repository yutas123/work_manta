<script setup>
import image from '@/assets/images/recommendBadge.svg?image'
</script>
<template>
  <div class="recommendBadge">
    <img :src="image" alt="おすすめ" width="72" height="29" />
  </div>
</template>
<style lang="scss" scoped>
.recommendBadge {
  & > img {
    vertical-align: middle;
  }
}
</style>
