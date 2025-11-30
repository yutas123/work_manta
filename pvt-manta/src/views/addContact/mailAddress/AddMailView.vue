<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { onMounted } from 'vue'
import { usePageDataStore } from '@/store'
import ButtonContainer from '@/components/ButtonContainer.vue'
import CommonDialog from '@/components/CommonDialog.vue'
import PageInner from '@/components/PageInner.vue'
import TextField from '@/components/TextField.vue'

//ヘッダー切り替え
const pageDataStore = usePageDataStore()
onMounted(() => {
  pageDataStore.update({
    headerType: 'back',
    isShowBottomNav: true,
    isShowHeader: true,
  })
})

const router = useRouter()
const route = useRoute()
const dialog = defineModel(false)

const onOpenClicked = () => {
  dialog.value = true
}
const onCloseClicked = () => {
  dialog.value = false
}
const inputAddressText = ref('')
const onSubmitClicked = () => {
  router.push({ path: '/add-mail/check', query: { key: route.query.key } })
}
</script>

<template>
  <PageInner>
    <v-container>
      <div class="addMail">
        <div class="addMail__title">メールアドレスの登録</div>
        <div class="addMail__description">
          メールアドレスを入力してください。<br />「送信」ボタンをタップすると仮登録メールが届きます。
        </div>
        <TextField label="メールアドレス" placeholder="honninno@mailad.com" v-model="inputAddressText" class="pt-6" />
        <ButtonContainer label="送信" class="w-100 mt-6" @click="onOpenClicked" />
        <div class="pt-8">
          <div class="addMail__cautionNote">
            ※メールアドレス入力間違い等にご注意ください。<br />
            ※登録有効期限は60分です。<br />
            ※追加前には追加するメールアドレスのドメイン指定受信に<br />
            「school-i.net」を追加してください。<br />
            届かない場合は、ドメイン指定受信の設定をしてください。
          </div>
        </div>
      </div>
    </v-container>
    <!-- 送信確認ダイアログ -->
    <CommonDialog v-model="dialog" title="送信確認">
      <div class="pa-4">下記メールアドレスに仮登録メールを送信します。よろしいですか？</div>
      <div class="addMail__dialogAddress">{{ inputAddressText }}</div>
      <div class="pa-4 d-flex">
        <ButtonContainer type="outlined" label="キャンセル" class="flex-1-1-100 mr-4" @click="onCloseClicked" />
        <ButtonContainer label="送信" class="flex-1-1-100" @click="onSubmitClicked" />
      </div>
    </CommonDialog>
  </PageInner>
</template>

<style scoped lang="scss">
.addMail {
  color: $color-gray-900-primary;
  &__title {
    @include font-title-large-2;
  }
  &__description {
    @include font-body-medium;
    padding: 12px 0 24px;
  }
  &__cautionNote {
    @include font-label-small;
  }
  &__dialogAddress {
    padding: 0 16px 16px 16px;
    @include font-title-small-2;
  }
}
</style>
