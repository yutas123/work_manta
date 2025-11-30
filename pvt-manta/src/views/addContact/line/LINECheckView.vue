<script setup>
import { onMounted } from 'vue'
import { usePageDataStore } from '@/store'
import { replaceDateDelimiter } from '@/utils/dateUtil'
import { format } from 'date-fns'

import OfficialBadgeLINE from '@/components/OfficialBadgeLINE.vue'
import ButtonContainer from '@/components/ButtonContainer.vue'
import PageInner from '@/components/PageInner.vue'

// ダミーJSON
import accountLinePass from '@/assets/json/accountLinePass.json'

//ヘッダー切り替え
const pageDataStore = usePageDataStore()
onMounted(() => {
  pageDataStore.update({
    headerType: 'back',
    isShowBottomNav: true,
    isShowHeader: true,
  })
})

const onSubmitClicked = () => {}
</script>

<template>
  <PageInner>
    <v-container>
      <div class="lineCheck">
        <div class="lineCheck__title">LINEアカウントの登録</div>
        <div class="lineCheck__subTitle">1. 招待用認証コードの確認</div>
        <template v-if="accountLinePass.isMe">
          <div class="lineCheck__description">
            招待用認証コードは後ほど入力が必要です。<br />
            メモをとるかクリップボードにコピーしてください。
          </div>
          <div class="lineCheck__codeArea">
            <div class="lineCheck__codeItem">
              <div class="lineCheck__codeItem--title">招待用認証コード</div>
              <div class="lineCheck__codeItem--text">{{ accountLinePass.passCode }}</div>
              <div class="lineCheck__codeItem--limitDate">
                有効期限 :&nbsp;{{ format(replaceDateDelimiter(accountLinePass.date), 'yyyy年M月d日 HH:mm') }}
              </div>
            </div>
          </div>
          <div class="lineCheck__subTitle">2. LINEアカウントの友だち追加</div>
          <div class="lineCheck__description">
            下記「友だち追加」ボタンからLINEアカウントを友だち追加してください。
            <div class="lineCheck__badge">
              <OfficialBadgeLINE :link="accountLinePass.link" />
            </div>
          </div>
        </template>
        <template v-else>
          <div class="lineCheck__description">
            招待用認証コードは後ほど入力が必要です。<br />
            直接口頭で伝えるか、紙に書いて渡してください。
          </div>
          <div class="lineCheck__codeArea">
            <div class="lineCheck__codeItem">
              <div class="lineCheck__codeItem--title">招待用認証コード</div>
              <div class="lineCheck__codeItem--text">{{ accountLinePass.passCode }}</div>
              <div class="lineCheck__codeItem--limitDate">
                有効期限 :&nbsp;{{ format(replaceDateDelimiter(accountLinePass.date), 'yyyy年M月d日 HH:mm') }}
              </div>
            </div>
          </div>
          <div class="lineCheck__subTitle">2. LINEアカウントの招待</div>
          <div class="lineCheck__description">
            下記「招待メッセージ送信」ボタンから、招待したい家族を選択して送信ボタンを押してください。
          </div>
          <div class="d-flex justify-center">
            <ButtonContainer label="招待メッセージ送信" color="line" class="w-100" @click="onSubmitClicked" />
          </div>
        </template>
      </div>
    </v-container>
  </PageInner>
</template>

<style scoped lang="scss">
.lineCheck {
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
    padding: 16px 0;
  }

  &__badge {
    display: flex;
    justify-content: center;
    padding-top: 16px;
    button {
      width: 122px;
      height: 38px;
      box-shadow: 0px 2px 4px 0px rgba(0, 0, 0, 0.16);
      border-radius: 4px;
    }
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
    &--limitDate {
      @include font-label-small-2;
      display: flex;
      justify-content: center;
      padding-top: 16px;
    }
  }
  //ButtonContainerコンポーネントではテキスト色をwhiteにできないため以下を適用
  .bg-line {
    color: white !important;
  }
}
</style>
