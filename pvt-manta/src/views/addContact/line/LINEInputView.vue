<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { onMounted } from 'vue'
import { usePageDataStore } from '@/store'
import ButtonContainer from '@/components/ButtonContainer.vue'
import TextField from '@/components/TextField.vue'
import CheckBox from '@/components/CheckBox.vue'
import PageInner from '@/components/PageInner.vue'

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
const selectedValue = ref([])
const onLoginClicked = () => {
  router.push('/general/privacy')
}
</script>

<template>
  <PageInner>
    <v-container>
      <div class="lineInput">
        <div class="lineInput__title">認証コードの入力</div>
        <div class="pt-4">
          <div class="lineInput__description">
            登録用紙に記載されている認証コードを入力してください。<br />
            招待用の認証コードをお持ちの方は、そちらを入力してください。
          </div>
        </div>
        <TextField label="認証コード" placeholder="A00000" class="mt-12" />
        <div class="d-flex justify-center">
          <ButtonContainer label="ログイン" class="w-100 mt-6" color="primary" @click="onLoginClicked" />
        </div>
        <CheckBox label="ログイン情報を保持する" value="0" class="mt-3" v-model="selectedValue" />
        <div class="lineInput__description">次回から自動でログインできるようになります。</div>
      </div>
    </v-container>
  </PageInner>
</template>

<style scoped lang="scss">
.lineInput {
  color: $color-gray-900-primary;
  &__title {
    @include font-title-large-2;
  }
  &__description {
    @include font-label-large;
  }
}
</style>
