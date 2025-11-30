<script setup>
import { onMounted } from 'vue'
import { usePageDataStore } from '@/store'
import AppLoading from '@/components/AppLoading.vue'
import PageInner from '@/components/PageInner.vue'

const pageDataStore = usePageDataStore()

onMounted(() => {
  pageDataStore.update({
    headerType: 'login',
    isShowBottomNav: false,
  })
})
</script>
<template>
  <PageInner>
    <div class="loading-in">
      <div class="loading-in__content">
        <img class="loading-in__img" src="@/assets/images/splash_logo.png" alt="さくら連絡網ロゴ" />
        <div class="loading-in__text">ログイン中です。しばらくお待ちください。</div>
      </div>
      <AppLoading />
    </div>
  </PageInner>
</template>

<style lang="scss" scoped>
.loading-in {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  &__content {
    margin-bottom: 80px;
  }
  &__img {
    width: 295px;
    margin-bottom: 24px;
  }
  &__text {
    @include font-label-large-2;
  }
}
</style>
