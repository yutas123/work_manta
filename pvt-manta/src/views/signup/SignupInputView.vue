<script setup>
import { ref, onMounted } from 'vue'
import { usePageDataStore } from '@/store'
import PageInner from '@/components/PageInner.vue'
import TextField from '@/components/TextField.vue'
import ButtonContainer from '@/components/ButtonContainer.vue'
import CommonDialog from '@/components/CommonDialog.vue'
import router from '@/router'

const pageDataStore = usePageDataStore()

//  リアクティブ
const authCode = ref('')
const dialog = ref(false)
//  APIレスポンスダミー
const response = 'ok'
//  ログインボタン押下
const onLogin = () => {
  response == 'ok' ? router.push({ path: `/general/privacy` }) : (dialog.value = true)
}

onMounted(() => {
  pageDataStore.update({
    headerType: 'login',
    isShowBottomNav: false,
  })
})
</script>

<template>
  <PageInner>
    <div class="signupInput">
      <div class="signupInput__title">認証コードの入力</div>
      <div class="signupInput__description">
        登録用紙に記載されている認証コードを入力してください。<br />
        招待用の認証コードをお持ちの方は、そちらを入力してください。
      </div>
      <div class="signupInput__form">
        <TextField v-model="authCode" label="認証コード" placeholder="A00000" />
        <ButtonContainer label="ログイン" class="w-100" @click="onLogin" />
      </div>
    </div>
    <CommonDialog v-model="dialog" title="登録できませんでした">
      <div class="dialog">
        <div>レスポンスメッセージ</div>
        <ButtonContainer type="outlined" label="戻る" class="w-100" @click="dialog = false" />
      </div>
    </CommonDialog>
  </PageInner>
</template>

<style lang="scss" scoped>
.signupInput {
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  &__title {
    @include font-title-large-2;
  }
  &__description {
    @include font-body-small;
  }
  &__form {
    display: flex;
    flex-direction: column;
    gap: 24px;
    padding-top: 24px;
  }
}
.dialog {
  padding: 0 16px 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
