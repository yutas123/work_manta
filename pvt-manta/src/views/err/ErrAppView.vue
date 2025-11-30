<script setup>
import { onMounted } from 'vue'
import { usePageDataStore } from '@/store'
import ButtonContainer from '@/components/ButtonContainer.vue'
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
    <div class="errApp">
      <img class="errApp__img" src="@/assets/images/splash_logo.png" alt="さくら連絡網ロゴ" />
      <div class="errApp__text">
        システムへのログインに失敗しました。<br />
        ネットワーク接続環境を確認し、再度接続を実行してください。
      </div>
      <RouterLink class="w-100 mb-6" to="/message">
        <ButtonContainer label="ログイン" class="w-100" />
      </RouterLink>
      <RouterLink class="w-100" to="/signup/input">
        <ButtonContainer label="登録手順書から再登録" class="w-100" />
      </RouterLink>
    </div>
  </PageInner>
</template>

<style lang="scss" scoped>
.errApp {
  padding: 0 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  &__img {
    width: 295px;
    margin: 40px 0;
  }
  &__text {
    @include font-body-medium;
    margin-bottom: 40px;
  }
}
</style>
