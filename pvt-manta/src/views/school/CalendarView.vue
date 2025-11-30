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
import schoolCalendar from '@/assets/json/schoolCalendar.json'
import currentAccount from '@/assets/json/currentAccount.json'

const pageDataStore = usePageDataStore()
const router = useRouter()
const route = useRoute()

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

const selectedMonth = ref(schoolCalendar.month)
const schoolItems = schoolCalendar.items
const currentUser = currentAccount.accounts.find(el => el.isCurrent)
const userName = currentUser.nickName ? currentUser.nickName : currentUser.name
const showBottomSheet = ref(false)
const showIdAddSheet = ref(false)
const snackbarVisible = ref(false)

const isToday = computed(() => day => {
  return isTodayByDateFns(new Date(`${schoolCalendar.year}/${schoolCalendar.month}/${day}`))
})

const handleCalendarItemClick = (recode, day) => {
  if (!recode) return

  router.push({ path: '/school/detail', query: { key: `${schoolCalendar.year}${selectedMonth.value}${day}` } })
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
  if (route.query.isSuccess) snackbarVisible.value = true
  pageDataStore.update({
    pageTitle: '学校へ連絡',
  })
})
</script>

<template>
  <div class="school-calender">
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
      <div v-for="(item, index) in schoolItems" :key="index">
        <CalendarItem
          :id="item.date"
          :date="item.date"
          :day="DAYS_OF_WEEK[item.day]"
          :is-health-check="false"
          :contact-items="item.recode"
          :on-the-day="isToday(item.date)"
          @click="handleCalendarItemClick(item.recode, item.date)"
        />
      </div>
      <RouterLink to="/school">
        <FloatingActionButton type="contact" class="school-calender__fab" />
      </RouterLink>
    </PageInner>
    <BottomSheet v-model="showBottomSheet">
      <MonthItem :month="Number(selectedMonth)" :year="Number(schoolCalendar.year)" />
      <div>
        <div v-for="(month, index) in SCHOOL_MONTH" :key="index">
          <MonthItem :month="month" :selected="selectedMonth == month" @click="handleSelectMonth(month)" />
        </div>
      </div>
    </BottomSheet>
    <UserSelect :accounts="currentAccount.accounts" :is-all="currentAccount.isAll" v-model="showIdAddSheet" />
  </div>
  <SnackBar v-model="snackbarVisible" text="登録が完了しました" :has-f-a-b-page="true" />
</template>

<style lang="scss" scoped>
.school-calender {
  &__fab {
    position: fixed;
    right: 16px;
    bottom: 116px;
  }
}
</style>
