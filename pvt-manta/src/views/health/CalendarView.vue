<script setup>
import { ref, computed, onMounted } from 'vue'
import { usePageDataStore } from '@/store'
import { useRouter, useRoute } from 'vue-router'
import { isToday as isTodayByDateFns, getMonth } from 'date-fns'
import StudentNav from '@/components/StudentNav.vue'
import CalendarItem from '@/components/CalendarItem.vue'
import FloatingActionButton from '@/components/FloatingActionButton.vue'
import CalendarMonthItem from '@/components/CalendarMonthItem.vue'
import PageInner from '@/components/PageInner.vue'
import BottomSheet from '@/components/BottomSheet.vue'
import MonthItem from '@/components/MonthItem.vue'
import UserSelect from '@/components/UserSelect.vue'
import SnackBar from '@/components/SnackBar.vue'

// ダミーデータJSON
import healthCalendar from '@/assets/json/healthCalendar.json'
import currentAccount from '@/assets/json/currentAccount.json'

const pageDataStore = usePageDataStore()

const router = useRouter()
const route = useRoute();

const DAYS_OF_WEEK = {
  0: '日',
  1: '月',
  2: '火',
  3: '水',
  4: '木',
  5: '金',
  6: '土',
}
const SCHOOL_MONTH = [4, 5, 6, 7, 8, 9, 10, 11, 12, 1, 2, 3]

const selectedMonth = ref(healthCalendar.month)
const calendarItems = healthCalendar.items
const currentUser = currentAccount.accounts.find(el => el.isCurrent)
const userName = currentUser.nickName ? currentUser.nickName : currentUser.name
const showBottomSheet = ref(false)
const showIdAddSheet = ref(false)
const snackbarVisible = ref(false)

const isToday = computed(() => day => {
  return isTodayByDateFns(new Date(`${healthCalendar.year}/${healthCalendar.month}/${day}`))
})

const handleCalendarItemClick = recode => {
  if (!recode) return

  router.push({ path: '/health/detail', query: { key: `${recode.key}` } })
}

const handleNowClick = () => {
  if (getMonth(new Date()) + 1 != selectedMonth.value) {
    selectedMonth.value = getMonth(new Date()) + 1
  }

  const now = new Date().getDate()
  const element = document.getElementById(now)

  if (element) element.scrollIntoView({ behavior: 'smooth', block: 'center' })
}

const handleMonthClick = () => {
  showBottomSheet.value = true
}

const handleSelectMonth = month => {
  selectedMonth.value = month
  showBottomSheet.value = false
}

onMounted(() => {
  if(route.query.isSuccess) snackbarVisible.value = true
  pageDataStore.update({
    pageTitle: '健康チェック',
  })
})
</script>

<template>
  <div class="health-Calendar">
    <StudentNav
      :user-color="currentUser.color"
      :user-name="userName"
      :school="currentUser.school"
      :count="currentUser.noCheck"
      :is-all="currentAccount.isAll"
      :has-badge="currentAccount.accounts.some(item => item.noCheck && !item.isCurrent)"
      @arrow="showIdAddSheet = true"
    />
    <PageInner>
      <CalendarMonthItem :month="String(selectedMonth)" @onMonthClick="handleMonthClick" @onNowClick="handleNowClick" />
      <template v-for="item in calendarItems" :key="item.date">
        <CalendarItem
          :id="item.date"
          :date="item.date"
          :day="DAYS_OF_WEEK[item.day]"
          :is-health-check="true"
          :registered="!!item.recode?.key"
          :is-check="!!item.recode?.isCheck"
          :on-the-day="isToday(item.date)"
          @click="() => handleCalendarItemClick(item.recode)"
        />
      </template>
      <RouterLink to="/health">
        <FloatingActionButton type="health" class="health-calendar__fab" />
      </RouterLink>
    </PageInner>
    <BottomSheet v-model="showBottomSheet">
      <MonthItem :month="Number(selectedMonth)" :year="Number(healthCalendar.year)" />
      <div v-for="(month, index) in SCHOOL_MONTH" :key="index">
        <MonthItem :month="month" :selected="selectedMonth == month" @click="handleSelectMonth(month)" />
      </div>
    </BottomSheet>
    <UserSelect :accounts="currentAccount.accounts" :is-all="currentAccount.isAll" v-model="showIdAddSheet" />
  </div>
  <SnackBar v-model="snackbarVisible" text="登録が完了しました" :has-f-a-b-page="true" />
</template>

<style lang="scss" scoped>
.health-calendar__fab {
  position: fixed;
  right: 16px;
  bottom: 116px;
}
</style>
