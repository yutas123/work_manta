<script setup>
import { format } from 'date-fns'
import { onMounted } from 'vue'
import { usePageDataStore } from '@/store'
import { replaceDateDelimiter } from '@/utils/dateUtil'

import PageInner from '@/components/PageInner.vue'

// ダミーJSON
import accountMailPass from '@/assets/json/accountMailPass.json'

//ヘッダーの切り替え
const pageDataStore = usePageDataStore()
onMounted(() => {
  pageDataStore.update({
    headerType: 'back',
    isShowBottomNav: true,
    isShowHeader: true,
  })
})
</script>

<template>
  <PageInner>
    <v-container>
      <div class="mailCheck">
        <div class="mailCheck__title">メールアドレスの登録</div>
        <div class="mailCheck__subTitle">パスコードの確認</div>
        <div class="mailCheck__description">
          仮登録メールを送信しました。<br />本登録用のURLをタップし、下記のパスコードを入力してください。
        </div>
        <div class="mailCheck__codeArea">
          <div class="mailCheck__codeItem">
            <div class="mailCheck__codeItem--title">パスコード</div>
            <div class="mailCheck__codeItem--text">{{ accountMailPass.passCode }}</div>
            <div class="mailCheck__codeItem--limitText">
              有効期限 :&nbsp;
              <span>
                {{ format(replaceDateDelimiter(accountMailPass.date), 'yyyy年M月d日 HH:mm') }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </v-container>
  </PageInner>
</template>

<style scoped lang="scss">
.mailCheck {
  color: $color-gray-900-primary;
  &__title {
    @include font-title-large-2;
  }
  &__subTitle {
    padding-top: 32px;
    @include font-title-small-2;
  }
  &__description {
    @include font-body-medium;
    padding: 16px 0;
  }
  &__cautionNote {
    @include font-label-small;
  }
  &__codeArea {
    background: $color-primary-50;
    border-radius: 8px;
    padding: 32px;
    width: 100%;
  }
  &__codeItem {
    &--title {
      @include font-label-large-2;
      display: flex;
      justify-content: center;
    }
    &--text {
      @include font-headline-large-2;
      color: $color-primary;
      display: flex;
      justify-content: center;
      padding-top: 16px;
    }
    &--limitText {
      @include font-label-small-2;
      display: flex;
      justify-content: center;
      padding-top: 16px;
    }
  }
}
</style>
