<script setup>
import { ref, computed, onMounted } from 'vue'
import { usePageDataStore } from '@/store'
import { getMonth, format } from 'date-fns'
import ja from 'date-fns/locale/ja'
import { replaceDateDelimiter } from '@/utils/dateUtil'

import NewsList from '@/components/NewsList.vue'
import SectionTitle from '@/components/SectionTitle.vue'
import SortChip from '@/components/SortChip.vue'
import SortCondition from '@/components/SortCondition.vue'
import SortDial from '@/components/SortDial.vue'
import StarIcon from '@/components/StarIcon.vue'
import TextField from '@/components/TextField.vue'
import DatePicker from '@/components/DatePicker.vue'
import ButtonContainer from '@/components/ButtonContainer.vue'
import FloatingActionButton from '@/components/FloatingActionButton.vue'
import PageInner from '@/components/PageInner.vue'
import StudentNav from '@/components/StudentNav.vue'
import NotificationMessage from '@/components/NotificationMessage.vue'
import IconContainer from '@/components/IconContainer.vue'
import UserSelect from '@/components/UserSelect.vue'

// ダミーJSON
import currentAccount from '@/assets/json/currentAccount.json'
import messageData from '@/assets/json/messageData.json'
import messageNews from '@/assets/json/messageNews.json'
import messageNotification from '@/assets/json/messageNotification.json'
import HiddenConfirmDialog from '@/components/HiddenConfirmDialog.vue'

const pageDataStore = usePageDataStore()

// ダミーデータ
const sortItems = [
  {
    label: 'メッセージ',
    value: 0,
  },
  {
    label: 'アンケート',
    value: 1,
  },
  {
    label: '安否確認',
    value: 2,
  },
]

const messages = messageData.messages
const currentUser = currentAccount.accounts.find(el => el.isCurrent)
const userName = currentUser.nickName ? currentUser.nickName : currentUser.name
const isAll = currentAccount.isAll

// 検索条件保持
const searchKeyword = ref('')
const isFavorite = ref(false)
const sortType = ref(null)
const hasFile = ref(false)
const unread = ref(false)
const hidden = ref(false)
const dateRange = ref(null)

const datePicker = ref(false)
const hiddenConfirmDialog = ref(false)
const isShowNotification = ref(messageNews.isNewsSystem)
const bottomSheet = ref(false)

const separatedMessageList = computed(() => {
  const array = []
  let currentMonth
  messages.forEach(message => {
    const month = getMonth(replaceDateDelimiter(message.date)) + 1
    if (currentMonth === month) {
      array.at(-1).list.push(message)
    } else {
      currentMonth = month
      array.push({
        month: month,
        list: [message],
      })
    }
  })
  return array
})

const sortDateLabel = computed(() => {
  if (dateRange.value) {
    if (dateRange.value.length === 1) {
      return format(dateRange.value[0], 'M月d日')
    } else {
      const startDate = format(dateRange.value[0], 'M月d日')
      const endDate = format(dateRange.value.at(-1), 'M月d日')
      return `${startDate} - ${endDate}`
    }
  }
  return '日付'
})

// 検索欄アイコン押下時
const onClearPressed = () => {
  searchKeyword.value = ''
}

// 日付チップス押下時
const onDateClicked = () => {
  if (dateRange.value) {
    dateRange.value = null // 選択中の日付をクリア
  } else {
    datePicker.value = true // DatePickerダイアログ展開
  }
}

// datePickerから日付選択時
const onDateSelected = val => {
  dateRange.value = val
}

// お気に入りボタン押下時
const onLikeClicked = key => {
  console.log(key)
}

// 非表示押下時
const onHiddenClicked = () => {
  hiddenConfirmDialog.value = true
}

// 非表示確認ダイアログの「非表示にする」押下時
const hiddenMessage = () => {
  hiddenConfirmDialog.value = false
}

// スクロールボタン押下時
const onScrollTopClicked = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  })
}

// 「もっと見る」押下時
const onMoreClicked = () => {}

onMounted(() => {
  pageDataStore.update({
    pageTitle: 'ホーム',
  })
})
</script>

<template>
  <div class="messageView">
    <RouterLink to="/message/no-que" v-if="messageNotification.que.isView">
      <div class="notification-banner notification-banner--questionnaire">
        <div class="notification-banner__inner">
          <span>未回答のアンケートが{{ messageNotification.que.count }}件あります</span>
          <IconContainer type="arrowRight" color="attention" />
        </div>
      </div>
    </RouterLink>
    <RouterLink to="/message/psw" v-if="messageNotification.psw.isView">
      <div class="notification-banner notification-banner--password">
        <div class="notification-banner__inner">
          <span>管理者画面への一時パスワードが発行されています</span>
          <IconContainer type="arrowRight" color="primary" />
        </div>
      </div>
    </RouterLink>
    <StudentNav
      :user-color="currentUser.color"
      :user-name="userName"
      :school="currentUser.school"
      :count="currentUser.noCheck"
      :is-all="currentAccount.isAll"
      :has-badge="currentAccount.accounts.some(item => item.noCheck && !item.isCurrent)"
      @arrow="bottomSheet = true"
    />
    <PageInner class="pageInner-custom">
      <div class="d-flex align-center ga-2 px-4 mt-4 mb-3">
        <TextField
          small
          label="キーワードを入力"
          v-model="searchKeyword"
          :append-inner-icon="searchKeyword ? 'close' : ''"
          @click-icon="onClearPressed"
        />
        <StarIcon :is-filled="isFavorite" @click="isFavorite = !isFavorite" />
      </div>

      <div class="d-flex ga-2 px-4 pb-4 overflow-x-scroll mb-4">
        <div><SortDial :sort-items="sortItems" v-model="sortType" /></div>
        <div><SortChip label="資料" v-model="hasFile" /></div>
        <div><SortChip label="未読" v-model="unread" /></div>
        <div><SortCondition :label="sortDateLabel" :filter-flg="!!dateRange" @click="onDateClicked" /></div>
        <div><SortChip label="非表示" v-model="hidden" /></div>
      </div>

      <template v-if="separatedMessageList.length">
        <template v-for="section in separatedMessageList" :key="section">
          <SectionTitle type="home" :title="`${section.month}月`" />
          <NewsList
            v-for="message in section.list"
            :key="message"
            :item-key="message.key"
            :type="message.type"
            :name="message.name"
            :title="message.title"
            :body="message.body"
            :is-check="message.isCheck"
            :is-open="message.isOpen"
            :is-like="message.isLike"
            :is-answer="message.isAnswer"
            :answer-limit="message.answerLimit"
            :is-delete="message.isDelete"
            :date="message.date"
            :is-expire="message.isExpire"
            :is-show-name="isAll"
            @hidden="onHiddenClicked"
            @like="onLikeClicked(message.key)"
          />
          <div class="spacer"></div>
        </template>
      </template>
      <template v-else>
        <div class="empty">
          <div class="empty__icon">
            <IconContainer type="search" size="40" color="gray500_placeholder" />
          </div>
          <span class="empty__description">該当メッセージはありません</span>
          <span class="empty__instruction">絞り込み条件を変更してください</span>
        </div>
      </template>

      <div class="d-flex justify-center w-100 py-6" v-if="messageData.isNext">
        <ButtonContainer type="text" label="もっと見る" prepend-icon="arrowBottom" @click="onMoreClicked" />
      </div>
      <div class="scrollTop">
        <FloatingActionButton type="pageLinkTop" @click="onScrollTopClicked" />
      </div>
    </PageInner>
  </div>

  <DatePicker v-model="datePicker" @submit="onDateSelected" />
  <HiddenConfirmDialog v-model="hiddenConfirmDialog" @hidden-message="hiddenMessage" />
  <NotificationMessage
    v-model="isShowNotification"
    title="システム側からのお知らせ"
    :date="format(replaceDateDelimiter(messageNews.date), 'M月d日（eee）', { locale: ja })"
    :text="messageNews.body"
    :news-key="messageNews.key"
  />
  <UserSelect :accounts="currentAccount.accounts" :is-all="currentAccount.isAll" v-model="bottomSheet" />
</template>

<style lang="scss" scoped>
.pageInner-custom {
  height: fit-content;
}
.messageView {
  height: 100%;
}
.notification-banner {
  @include font-label-small;
  &--questionnaire {
    background-color: $color-attention-bg;
    color: $color-attention;
  }
  &--password {
    background-color: $color-primary-50;
    color: $color-primary;
  }
  .notification-banner__inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: 0 auto;
    padding: 8px 16px;
    @include sp {
      width: 100%;
    }
    @include tb {
      width: 704px;
    }
  }
}
.spacer {
  height: 24px;
}
.empty {
  display: grid;
  place-items: center;
  padding-top: 100px;
  color: $color-gray-900-primary;
  .empty__icon {
    display: grid;
    place-items: center;
    width: 80px;
    height: 80px;
    border-radius: 100%;
    background-color: $color-gray-100;
  }
  .empty__description {
    margin-top: 24px;
    @include font-body-medium-2;
  }
  .empty__instruction {
    margin-top: 8px;
    @include font-body-small;
  }
}
.scrollTop {
  position: fixed;
  bottom: 109px;
  right: 16px;
}
</style>
