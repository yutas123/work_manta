<script setup>
import { useRouter } from 'vue-router'
import { onMounted } from 'vue'
import { usePageDataStore } from '@/store'
import ButtonContainer from '@/components/ButtonContainer.vue'
import PageInner from '@/components/PageInner.vue'
import TextField from '@/components/TextField.vue'

//ヘッダー切り替え
const pageDataStore = usePageDataStore()
onMounted(() => {
  pageDataStore.update({
    headerType: 'login',
    isShowBottomNav: false,
    isShowHeader: true,
  })
})
const router = useRouter()
const onLoginClicked = () => {
  router.push('/general/privacy')
}
</script>

<template>
  <PageInner>
    <v-container>
      <div class="appInput">
        <div class="appInput__title">認証コードの入力</div>
        <div class="pt-4">
          <div class="appInput__description">登録用紙に記載されている認証コードを入力してください。</div>
          <div class="appInput__description">招待用の認証コードをお持ちの方は、そちらを入力してください。</div>
        </div>
        <TextField label="認証コード" placeholder="A0000" class="mt-12" />
        <div class="d-flex justify-center">
          <ButtonContainer label="ログイン" class="w-100 mt-6" color="primary" @click="onLoginClicked()" />
        </div>
      </div>
    </v-container>
  </PageInner>
</template>

<style scoped lang="scss">
.appInput {
  color: $color-gray-900-primary;
  &__title {
    @include font-title-large-2;
  }
  &__description {
    @include font-label-large;
  }
}
</style>
