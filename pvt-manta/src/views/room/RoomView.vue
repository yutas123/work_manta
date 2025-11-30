<script setup>
import { ref, onMounted } from 'vue'
import { usePageDataStore } from '@/store'
import { format } from 'date-fns'
import ja from 'date-fns/locale/ja'
import { replaceDateDelimiter } from '@/utils/dateUtil'

import PageInner from '@/components/PageInner.vue'
import SakuraIcon from '@/components/SakuraIcon.vue'
import StudentNav from '@/components/StudentNav.vue'
import IconContainer from '@/components/IconContainer.vue'
import UserSelect from '@/components/UserSelect.vue'

import roomList from '@/assets/json/roomList.json'
import currentAccount from '@/assets/json/currentAccount.json'

const currentUser = currentAccount.accounts.find(el => el.isCurrent)
const userName = currentUser.nickName ? currentUser.nickName : currentUser.name

const bottomSheet = ref(false)

const onClickArrow = () => {
  bottomSheet.value = true
}

onMounted(() => {
  usePageDataStore().update({
    pageTitle: 'ルーム',
  })
})
</script>

<template>
  <div class="bg-gray100">
    <StudentNav
      :userColor="currentUser.color"
      :userName="userName"
      :school="currentUser.school"
      :count="currentUser.noCheck"
      :is-all="currentAccount.isAll"
      :has-badge="currentAccount.accounts.some(item => item.noCheck && !item.isCurrent)"
      @arrow="onClickArrow"
    />
    <UserSelect :accounts="currentAccount.accounts" :is-all="currentAccount.isAll" v-model="bottomSheet" />
    <PageInner>
      <div class="room__listWrapper">
        <div class="room__list" v-for="item in roomList.rooms" :key="item">
          <RouterLink :to="{ path: '/room/terms', query: { key: item.key } }">
            <div class="room__listHeader">
              <div class="room__titleArea">
                <SakuraIcon />
                <div class="room__title">{{ item.title }}</div>
              </div>
              <IconContainer type="arrowRight" size="24" />
            </div>
            <div class="room__body">
              {{ item.body }}
            </div>
            <div class="room__date">
              {{
                (item.body ? '最終投稿日：' : '作成日：') +
                format(replaceDateDelimiter(item.date), 'yyyy/M/d(eee) HH:mm', { locale: ja })
              }}
            </div>
          </RouterLink>
        </div>
      </div>
    </PageInner>
  </div>
</template>

<style lang="scss" scoped>
.room {
  &__listWrapper {
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 16px;
    min-height: calc(100vh - 230px);
  }
  &__list {
    border: solid 1px $color-gray-300-disabled;
    border-radius: 4px;
    padding: 16px 16px 20px;
    background-color: $color-white;
  }
  &__listHeader {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 16px;
    margin-bottom: 18px;
    border-bottom: solid 1px $color-gray-300-disabled;
  }
  &__titleArea {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  &__title {
    @include font-title-large-2; //fontsize違い
    color: $color-primary;
  }
  &__body {
    @include font-label-large;
    color: $color-gray-900-primary;
    margin-bottom: 8px;
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
  }
  &__date {
    @include font-label-small; //lineheight違い
    color: $color-gray-700-secondary;
  }
}
</style>
