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
    <div class="errTimeout__contentWrapper">
      <div class="errTimeout__title">タイムアウトしました</div>
      <div class="errTimeout__text">
        ログインから一定時間操作がなかったため、ログアウトされました。<br />
        操作を行うには再度ログインしてください。
      </div>
    </div>
    <div class="errTimeout__buttonWrapper">
      <RouterLink class="w-100" to="/message">
        <ButtonContainer label="ログイン" class="w-100" />
      </RouterLink>
    </div>
  </PageInner>
</template>

<style lang="scss" scoped>
.errTimeout {
  &__contentWrapper {
    padding: 24px 16px;
  }
  &__title {
    @include font-title-large-2;
    margin-bottom: 24px;
  }
  &__text {
    @include font-label-large;
  }
  &__buttonWrapper {
    padding: 20px 16px;
  }
}
</style>
