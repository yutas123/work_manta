<script setup>
import { format } from 'date-fns'
import { ref, onMounted } from 'vue'
import { usePageDataStore } from '@/store'
import { RouterLink } from 'vue-router'
import { replaceDateDelimiter } from '@/utils/dateUtil'

import AddressItem from '@/components/AddressItem.vue'
import ApplicationIcon from '@/components/ApplicationIcon.vue'
import BottomSheet from '@/components/BottomSheet.vue'
import ButtonContainer from '@/components/ButtonContainer.vue'
import ColorIcon from '@/components/ColorIcon.vue'
import IconContainer from '@/components/IconContainer.vue'
import LINEIcon from '@/components/LINEIcon.vue'
import SelectColor from '@/components/SelectColor.vue'
import StudentNav from '@/components/StudentNav.vue'
import TextField from '@/components/TextField.vue'
import PageInner from '@/components/PageInner.vue'

// ダミーJSON
import accountInfo from '@/assets/json/accountInfo.json'
import accountSetting from '@/assets/json/accountSetting.json'
import currentAccount from '@/assets/json/currentAccount.json'
import UserSelect from '@/components/UserSelect.vue'

//ヘッダー切り替え
const pageDataStore = usePageDataStore()
onMounted(() => {
  pageDataStore.update({
    pageTitle: 'マイページ',
    headerType: 'default',
    isShowBottomNav: true,
    isShowHeader: true,
  })
})

//「登録する」ボタンの表示
const addressData = accountInfo.mailAddressMax - accountInfo.mailAddress.length
const lineData = accountInfo.lineMax - accountInfo.line.length
const appsData = accountInfo.appsMax - accountInfo.apps.length

// 登録済みの連絡先がMAXの時、注意書き表示
const alertMaxContact = type => {
  const condition = {
    mailAddress: {
      name: 'メールアドレス',
      judge: accountInfo.mailAddressMax == accountInfo.mailAddress.length,
    },
    line: {
      name: 'LINE',
      judge: accountInfo.lineMax == accountInfo.line.length,
    },
    app: {
      name: '端末',
      judge: accountInfo.appsMax == accountInfo.apps.length,
    },
  }
  if (condition[type].judge) {
    return (
      '※新しい' +
      condition[type].name +
      'を登録したい場合は' +
      condition[type].name +
      'を一つ削除していただくか、別の登録方法を選択して下さい。'
    )
  } else {
    return false
  }
}

const nickNameData = ref(accountSetting.nickName)
const selectedColor = ref(accountSetting.colors.find(color => color.isCurrent)?.code || '')

//  アイコンカラーのカレント判定
const judgeCurrent = color => {
  return selectedColor.value == color
}

//  決定ボタン押下
const onDecisionClicked = () => {
  console.log('選択されたカラー:', selectedColor.value)
  console.log('更新された表示名:', nickNameData.value)
  settingSheet.value = false
}

//  キャンセルボタン押下
const onCancelClicked = () => {
  selectedColor.value = accountSetting.colors.find(color => color.isCurrent)?.code || ''
  nickNameData.value = accountSetting.nickName
  settingSheet.value = false
}

const idAddSheet = ref(false)
const settingSheet = ref(false)

onMounted(() => {
  usePageDataStore().update({
    pageTitle: 'マイページ',
  })
})
</script>

<template>
  <div class="mypage">
    <!--表示設定ボタンを押下時、モーダルが開く-->
    <StudentNav
      :userColor="accountInfo.icon"
      :userName="accountInfo.account"
      :school="accountInfo.school"
      :hasBadge="currentAccount.accounts.some(item => item.noCheck && !item.isCurrent)"
      :nickName="accountInfo.nickName ? accountInfo.nickName : accountInfo.account"
      :showSettingButton="true"
      :isAll="false"
      :count="currentAccount.accounts.find(el => el.isCurrent).noCheck"
      @settings="settingSheet = true"
      @arrow="idAddSheet = true"
    />
    <PageInner>
      <v-container class="borderBottom">
        <div class="information">
          <span class="information__title">基本情報</span>
          <div class="information__wrapper">
            <span class="information__class">{{ accountInfo.class }}</span>
            <span class="information__account">{{ accountInfo.account }}</span>
          </div>
          <div v-if="accountInfo.group.length > 0" class="information__tag">
            <template v-for="item in accountInfo.group" :key="item">
              <div class="information__tagItem">
                <IconContainer type="tag" size="16" class="mr-1" />
                {{ item }}
              </div>
            </template>
          </div>
        </div>
      </v-container>
      <v-container>
        <div class="contactList">
          <span class="contactList__title">連絡先一覧</span>
          <div class="contactItem">
            <div class="contactItem__title">
              <IconContainer type="mail" color="gray900_primary" />
              <span class="contactItem__text contactItem__text--mail">メールアドレス</span>
            </div>
            <template v-for="(item, index) in accountInfo.mailAddress" :key="index">
              <!--「登録する」押下時、連絡先詳細開く-->
              <RouterLink :to="{ path: '/mypage/detail', query: { key: item.key, account: accountInfo.key } }">
                <div>
                  <AddressItem
                    type="mailAddress"
                    :index="index"
                    :address="item.name"
                    :isSignin="item.isSignin"
                    :isAlert="item.isAlert"
                    class="mt-2"
                  />
                </div>
              </RouterLink>
            </template>
            <template v-for="item in addressData" :key="item">
              <!--「メールアドレス」押下時、連絡先追加に遷移-->
              <RouterLink :to="{ path: '/add-mail', query: { key: accountInfo.key } }">
                <div>
                  <ButtonContainer label="登録する" type="text" size="large" prependIcon="add" class="ml-2" />
                </div>
              </RouterLink>
            </template>
            <div v-if="alertMaxContact('mailAddress')" class="contactItem__caution">
              {{ alertMaxContact('mailAddress') }}
            </div>
          </div>
          <div class="contactItem">
            <div class="contactItem__title">
              <LINEIcon />
              <span class="contactItem__text contactItem__text--line">LINE</span>
            </div>
            <template v-for="(item, index) in accountInfo.line" :key="index">
              <!--「LINE」押下時、連絡先詳細に遷移-->
              <RouterLink :to="{ path: '/mypage/detail', query: { key: item.key, account: accountInfo.key } }">
                <div>
                  <AddressItem
                    type="line"
                    :index="index"
                    :address="format(replaceDateDelimiter(item.date), 'yyyy/M/d')"
                    :isSignin="item.isSignin"
                    :isAlert="item.isAlert"
                    class="mt-2"
                  />
                </div>
              </RouterLink>
            </template>
            <div v-if="alertMaxContact('line')" class="contactItem__caution">{{ alertMaxContact('line') }}</div>
            <template v-for="item in lineData" :key="item">
              <!--「登録する」押下時、連絡先追加に遷移-->
              <RouterLink :to="{ path: '/add-line', query: { key: accountInfo.key } }">
                <div>
                  <ButtonContainer label="登録する" type="text" size="large" prependIcon="add" class="ml-2" />
                </div>
              </RouterLink>
            </template>
          </div>
          <div class="contactItem">
            <div class="contactItem__title">
              <ApplicationIcon :rounded="true" />
              <span class="contactItem__text contactItem__text--app">アプリ</span>
            </div>
            <template v-for="(item, index) in accountInfo.apps" :key="index">
              <!--「登録する」押下時、連絡先詳細に遷移-->
              <RouterLink :to="{ path: '/mypage/detail', query: { key: item.key, account: accountInfo.key } }">
                <div>
                  <AddressItem
                    type="app"
                    :index="index"
                    :address="item.device + '（' + format(replaceDateDelimiter(item.date), 'yyyy/M/d') + '）'"
                    :isSignin="item.isSignin"
                    :isAlert="item.isAlert"
                    class="mt-2"
                  />
                </div>
              </RouterLink>
            </template>
            <template v-for="item in appsData" :key="item">
              <!--「アプリ」押下時、連絡先追加に遷移-->
              <RouterLink :to="{ path: '/add-app', query: { key: accountInfo.key } }">
                <div>
                  <ButtonContainer label="登録する" type="text" size="large" prependIcon="add" class="ml-2" />
                </div>
              </RouterLink>
            </template>
            <div v-if="alertMaxContact('app')" class="contactItem__caution">{{ alertMaxContact('app') }}</div>
          </div>
        </div>
      </v-container>
      <!-- id追加モーダル -->
      <UserSelect :accounts="currentAccount.accounts" :is-all="currentAccount.isAll" v-model="idAddSheet" />
      <!-- 表示設定モーダル -->
      <BottomSheet v-model="settingSheet">
        <div class="bottomSheet">
          <v-container>
            <div class="settingNav">
              <ColorIcon :color="selectedColor" has-logo />
              <div class="settingNav__userInfo">
                <span class="settingNav__userInfoSchool">{{ accountSetting.school }}</span>
                <span class="settingNav__userInfoUserName">{{
                  accountSetting.nickName ? accountSetting.nickName : accountSetting.nickName
                }}</span>
              </div>
            </div>
            <div class="sheetItem">
              <span class="sheetItem__text">氏名</span>
              <span class="sheetItem__account">{{ accountSetting.account }}</span>
            </div>
            <div class="sheetItem">
              <span class="sheetItem__text">表示名</span>
              <TextField class="py-4" v-model="nickNameData" />
            </div>
            <div class="selectColor">
              <span class="selectColor__text">カラー</span>
              <div class="selectColor__grid">
                <template v-for="(item, index) in accountSetting.colors" :key="index">
                  <div class="selectColor__gridItem">
                    <SelectColor
                      :color="item.code"
                      :selected="judgeCurrent(item.code)"
                      @click="selectedColor = item.code"
                    />
                  </div>
                </template>
              </div>
            </div>
          </v-container>
          <div class="bottomArea">
            <a class="bottomArea__button">
              <ButtonContainer type="outlined" label="キャンセル" class="w-100" @click="onCancelClicked" />
            </a>
            <div class="bottomArea__button">
              <ButtonContainer label="決定" class="w-100" @click="onDecisionClicked" />
            </div>
          </div>
        </div>
      </BottomSheet>
    </PageInner>
  </div>
</template>

<style lang="scss" scoped>
.borderBottom {
  border-bottom: solid 1px $color-gray-300-disabled;
}

.information {
  &__title {
    @include font-body-medium-2;
    padding-top: 8px;
  }
  &__wrapper {
    display: flex;
    flex-direction: column;
    padding-top: 16px;
  }
  &__class {
    @include font-body-medium;
  }
  &__account {
    @include font-title-small;
    padding-top: 10px;
  }
  &__tag {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    @include font-label-large;
    padding-top: 16px;
    padding-bottom: 8px;
  }
  &__tagItem {
    padding-right: 8px;
  }
}
.contactList {
  &__title {
    @include font-title-small-2;
  }
  .contactItem {
    padding-top: 16px;
    &__title {
      display: flex;
      align-items: center;
      @include font-body-medium-2;
    }
    &__text {
      padding: 4px;
      &--mail {
        color: $color-gray-900-primary;
      }
      &--line {
        color: $color-line;
      }
      &--app {
        color: $color-primary;
      }
    }
    &__caution {
      padding-top: 16px;
      @include font-label-small;
    }
  }
}
//登録するボタンのデフォルトpaddingを解除するため適用
.v-btn--size-large {
  padding: 0;
}

.bottomSheet {
  display: flex;
  flex-direction: column;
  .settingNav {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    padding-bottom: 16px;
    gap: 12px;
    border-bottom: solid 1px $color-gray-300-disabled;
    &__userInfo {
      margin-right: auto;
    }
    &__userInfoSchool {
      display: inline-block;
      margin-bottom: 4px;
      @include font-label-large;
      color: $color-gray-700-secondary;
    }
    &__userInfoUserName {
      display: flex;
      align-items: center;
      gap: 4px;
      @include font-title-large-2;
      line-height: 21px;
      color: $color-primary;
    }
  }
  .sheetItem {
    display: flex;
    flex-direction: column;
    padding: 0 4px;
    &__text {
      @include font-label-large;
      padding-top: 16px;
    }
    &__account {
      padding-top: 16px;
    }
  }
  .selectColor {
    &__text {
      @include font-label-large;
      padding-top: 16px;
    }
    &__grid {
      display: grid;
      justify-content: center;
      width: 100%;
      padding: 16px 4px 0;
      grid-template-columns: repeat(5, 1fr);
      grid-template-rows: repeat(2, 52px);
    }
    &__gridItem {
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }
}
.bottomArea {
  background-color: $color-white;
  padding: 16px;
  width: 100%;
  display: flex;
  align-items: center;
  flex: 1;
  gap: 16px;
  box-shadow: 0px -1px 4px 0px rgba(0, 0, 0, 0.16);
  &__button {
    flex: 1;
  }
}
</style>
