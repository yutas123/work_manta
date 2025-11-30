<script setup>
import NewsLinkItem from './NewsLinkItem.vue'
const props = defineProps({
  items: {
    type: Array,
    required: true,
  },
})
</script>
<template>
  <div class="linkList">
    <NewsLinkItem v-for="(item, index) in props.items" :key="index" :label="item" />
  </div>
</template>

<style lang="scss" scoped>
.linkList {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
</style>
