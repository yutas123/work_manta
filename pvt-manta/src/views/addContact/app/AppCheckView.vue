<script setup>
import { format } from 'date-fns'
import { onMounted } from 'vue'
import { usePageDataStore } from '@/store'
import { replaceDateDelimiter } from '@/utils/dateUtil'

import ButtonContainer from '@/components/ButtonContainer.vue'
import PageInner from '@/components/PageInner.vue'

// ダミーJSON
import accountAppPass from '@/assets/json/accountAppPass.json'

//ヘッダー切り替え
const pageDataStore = usePageDataStore()
onMounted(() => {
  pageDataStore.update({
    headerType: 'back',
    isShowBottomNav: true,
    isShowHeader: true,
  })
})
const onMailInvitationClicked = () => {}
const onLineInvitationClicked = () => {}
</script>

<template>
  <PageInner>
    <v-container>
      <div class="appCheck">
        <div>
          <div class="appCheck__title">アプリアカウントの登録</div>
          <template v-if="accountAppPass.isMe">
            <div class="appCheck__subTitle">招待用認証コードの確認</div>
            <div class="appCheck__description">
              招待用認証コードは後ほど入力が必要です。<br />
              メモをとるかクリップボードにコピーしてください。
            </div>
            <div class="appCheck__codeArea">
              <div class="appCheck__codeItem">
                <div class="appCheck__codeItem--title">招待用認証コード</div>
                <div class="appCheck__codeItem--text">{{ accountAppPass.passCode }}</div>
                <div class="appCheck__codeItem--limitDate">
                  有効期限 :&nbsp;{{ format(replaceDateDelimiter(accountAppPass.date), 'yyyy年M月d日 HH:mm') }}
                </div>
              </div>
            </div>
          </template>
          <template v-else>
            <div class="appCheck__subTitle">1. 招待用認証コードの確認</div>
            <div class="appCheck__description">
              招待用認証コードは後ほど入力が必要です。<br />
              直接口頭で伝えるか、紙に書いて渡してください。
            </div>
            <div class="appCheck__codeArea">
              <div class="appCheck__codeItem">
                <div class="appCheck__codeItem--title">招待用認証コード</div>
                <div class="appCheck__codeItem--text">{{ accountAppPass.passCode }}</div>
                <div class="appCheck__codeItem--limitDate">
                  有効期限 :&nbsp;{{ format(replaceDateDelimiter(accountAppPass.date), 'yyyy年M月d日 HH:mm') }}
                </div>
              </div>
            </div>
            <div class="appCheck__subTitle">2. アプリのインストール</div>
            <div class="appCheck__description">
              下記ボタンよりメールかLINEでアプリの招待メッセージを送信できます。<br />
              招待メッセージに記載のURLよりアプリをインストールしてください。
            </div>
            <div class="d-flex justify-center flex-column">
              <ButtonContainer label="メールで招待" class="w-100 flex-column mt-6" @click="onMailInvitationClicked" />
              <ButtonContainer label="LINEで招待" class="mt-6" color="line" @click="onLineInvitationClicked" />
            </div>
          </template>
        </div>
      </div>
    </v-container>
  </PageInner>
</template>

<style scoped lang="scss">
.appCheck {
  color: $color-gray-900-primary;
  &__title {
    @include font-title-large-2;
  }
  &__subTitle {
    @include font-body-medium-2;
    padding-top: 32px;
  }
  &__description {
    @include font-body-medium;
    padding-top: 12px;
  }
  &__codeArea {
    background: $color-primary-50;
    border-radius: 8px;
    padding: 32px;
    margin: 24px 0 16px;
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
      padding-top: 10px;
    }
    &--limitDate {
      @include font-label-small-2;
      display: flex;
      justify-content: center;
      padding-top: 14px;
    }
  }
  //ButtonContainerコンポーネントではテキスト色をwhiteにできないため以下を適用
  .bg-line {
    color: white !important;
  }
}
</style>
