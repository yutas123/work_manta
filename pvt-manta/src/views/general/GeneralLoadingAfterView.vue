<script setup>
import { onMounted } from 'vue'
import { usePageDataStore } from '@/store'
import AppLoading from '@/components/AppLoading.vue'
import PageInner from '@/components/PageInner.vue'

const pageDataStore = usePageDataStore()

onMounted(() => {
  pageDataStore.update({
    headerType: 'default',
    isShowBottomNav: true,
  })
})
</script>
<template>
  <PageInner>
    <div class="loading-after">
      <AppLoading class="loading-after__progress" />
    </div>
  </PageInner>
</template>

<style lang="scss" scoped>
.loading-after {
  background: rgba(255, 255, 255, 0.4);
  z-index: 9999;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
