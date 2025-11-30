<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { onMounted } from 'vue'
import { usePageDataStore } from '@/store'

import ButtonContainer from '@/components/ButtonContainer.vue'
import CheckBox from '@/components/CheckBox.vue'
import PageInner from '@/components/PageInner.vue'
import TextField from '@/components/TextField.vue'

// ダミーJSON
import accountMailPassInput from '@/assets/json/accountMailPassInput.json'

//ヘッダー切り替え
const pageDataStore = usePageDataStore()
onMounted(() => {
  pageDataStore.update({
    headerType: 'login',
    isShowBottomNav: false,
    isShowHeader: true,
  })
})

const selectedValue = ref([])
const router = useRouter()
const onLoginClicked = () => {
  router.push('/general/privacy')
}
</script>

<template>
  <PageInner>
    <v-container>
      <div class="mailInput">
        <div class="mailInput__title">パスコードの入力</div>
        <div class="mailInput__description">
          <span class="font-weight-bold">
            {{ accountMailPassInput.mailAddress }}
          </span>
          の本登録を行います。
        </div>
        <div class="mailInput__description">メールアドレス追加時に表示されたパスコードを入力してください。</div>
        <TextField label="パスコード" placeholder="0000" class="mt-12" />
        <div class="d-flex justify-center">
          <ButtonContainer label="ログイン" class="w-100 mt-6" color="primary" @click="onLoginClicked" />
        </div>
        <CheckBox label="ログイン情報を保持する" value="0" class="mt-3" v-model="selectedValue" />
        <div class="mailInput__description">次回から自動でログインできるようになります。</div>
      </div>
    </v-container>
  </PageInner>
</template>

<style scoped lang="scss">
.mailInput {
  color: $color-gray-900-primary;
  &__title {
    @include font-title-large-2;
  }
  &__description {
    @include font-label-large;
    padding-top: 12px;
  }
}
</style>
