<script setup>
import { onMounted } from 'vue'
import { usePageDataStore } from '@/store'
import PageInner from '@/components/PageInner.vue'

const pageDataStore = usePageDataStore()

onMounted(() => {
  pageDataStore.update({
    isShowBottomNav: false,
    isShowHeader: false,
  })
})
</script>
<template>
  <PageInner>
    <div class="splash">
      <img class="splash__img" src="@/assets/images/splash_logo.png" alt="さくら連絡網ロゴ" />
    </div>
  </PageInner>
</template>

<style lang="scss" scoped>
.splash {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  &__img {
    width: 295px;
  }
}
</style>
