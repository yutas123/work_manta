<script setup>
import { onMounted } from 'vue'
import { usePageDataStore } from '@/store'
import selectErr from '@/assets/json/selectError.json'
import ButtonContainer from '@/components/ButtonContainer.vue'
import PageInner from '@/components/PageInner.vue'

const pageDataStore = usePageDataStore()

onMounted(() => {
  pageDataStore.update({
    headerType: selectErr.isSignin ? 'default' : 'login',
    isShowBottomNav: selectErr.isSignin,
  })
})
</script>

<template>
  <PageInner>
    <div class="errErr__contentWrapper">
      <div class="errErr__title">エラーが発生しました</div>
      <div class="errErr__text">{{ selectErr.message }}</div>
    </div>
    <div class="errErr__buttonWrapper">
      <RouterLink v-if="!selectErr.isErr" :to="selectErr.link" class="w-100">
        <ButtonContainer type="outlined" label="戻る" class="w-100" />
      </RouterLink>
    </div>
  </PageInner>
</template>

<style lang="scss" scoped>
.errErr {
  &__contentWrapper {
    padding: 24px 16px;
  }
  &__title {
    @include font-title-large-2;
    margin-bottom: 24px;
  }
  &__text {
    @include font-label-large;
    white-space: pre-wrap;
  }
  &__buttonWrapper {
    padding: 20px 16px;
  }
}
</style>
