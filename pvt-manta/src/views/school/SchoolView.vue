<script setup>
import { ref, computed, onMounted } from 'vue'
import { usePageDataStore } from '@/store'
import { RouterLink, useRouter } from 'vue-router'
import { format, addDays, endOfDay } from 'date-fns'
import ja from 'date-fns/locale/ja'
import { replaceDateDelimiter } from '@/utils/dateUtil'

import StudentNav from '@/components/StudentNav.vue'
import ButtonContainer from '@/components/ButtonContainer.vue'
import TextBox from '@/components/TextBox.vue'
import PageInner from '@/components/PageInner.vue'
import SelectWithBottomSheet from '@/components/SelectWithBottomSheet.vue'
import SelectWithDatePicker from '@/components/SelectWithDatePicker.vue'
import UserSelect from '@/components/UserSelect.vue'

import currentAccount from '@/assets/json/currentAccount.json'
import schoolForm from '@/assets/json/schoolForm.json'

const pageDataStore = usePageDataStore()
const router = useRouter()

const currentUser = currentAccount.accounts.find(el => el.isCurrent)
const userName = currentUser.nickName ? currentUser.nickName : currentUser.name

const headlineSelectValue = ref(schoolForm.done.items ?? schoolForm.items.flatMap(i => i.label)[0].value ?? '')
const reasonSelectValue = ref(schoolForm.done.choices ?? '')
const noteValue = ref(schoolForm.done.freearea ?? '')
const showIdAddSheet = ref(false)

const headlineSelectRef = ref(null)
const reasonSelectRef = ref(null)
const dateSelectRef = ref(null)

const resetForm = () => {
  noteValue.value = ''
  dateSelectRef.value.reset()
  reasonSelectRef.value.reset()
  headlineSelectRef.value.reset(schoolForm.items.flatMap(i => i.label)[0].value)
}

const getReasonSelectItems = computed(() => {
  if (!headlineSelectValue.value) return []
  return schoolForm.items.find(i => i.label.value == headlineSelectValue.value).choices
})

const getLimit = computed(() => {
  if (!headlineSelectValue.value) return ''
  return schoolForm.items.find(i => i.label.value == headlineSelectValue.value).freearea.characterLimit
})

const getHelperText = computed(() => {
  const limit = getLimit.value
  return limit ? `${limit}文字まで` : ''
})

const getDescription = computed(() => {
  if (!headlineSelectValue.value) return ''
  return schoolForm.items.find(i => i.label.value == headlineSelectValue.value).description
})

const isFreeAreaUse = computed(() => {
  if (!headlineSelectValue.value) return ''
  return schoolForm.items.find(i => i.label.value == headlineSelectValue.value).freearea.isUse
})

const getDonePeriodDate = () => {
  const startDate = replaceDateDelimiter(schoolForm.done.period[0])
  const endDate = replaceDateDelimiter(schoolForm.done.period[1])
  const dates = []
  let currentDate = startDate

  while (currentDate <= endDate) {
    dates.push(new Date(currentDate))
    currentDate = addDays(currentDate, 1)
  }
  dates.push(endOfDay(endDate))

  return dates
}

const dateSelectValue = ref(schoolForm.done.period.length ? getDonePeriodDate() : null )

const handleSubmit = () => {
  console.log('内容' + headlineSelectValue.value)
  console.log('理由' + reasonSelectValue.value)
  console.log('期間' + dateSelectValue.value)
  console.log('備考' + noteValue.value)

  router.push({ path: '/school/calendar', query: {isSuccess: true} })
}

onMounted(() => {
  pageDataStore.update({
    pageTitle: '学校へ連絡',
  })
})
</script>

<template>
  <div>
    <StudentNav
      :user-color="currentUser.color"
      :user-name="userName"
      :school="currentUser.school"
      :count="currentUser.noCheck"
      :is-all="currentAccount.isAll"
      :has-badge="currentAccount.accounts.some(item => item.noCheck && !item.isCurrent)"
      @arrow="showIdAddSheet = true"
    />
    <PageInner class="pa-4">
      <div class="date-container">
        <span class="date-container__text">
          {{ format(replaceDateDelimiter(schoolForm.date), 'M月d日（eee）', { locale: ja }) }}
        </span>
        <RouterLink to="/school/calendar">
          <ButtonContainer
            class="date-container__button"
            label="カレンダー"
            type="text"
            prepend-icon="calendar"
          ></ButtonContainer>
        </RouterLink>
      </div>
      <div class="contact-list-container">
        <SelectWithBottomSheet
          ref="headlineSelectRef"
          :choice-items="schoolForm.items.flatMap(i => i.label)"
          :descriptions="schoolForm.items.flatMap(i => i.description)"
          label="内容"
          v-model="headlineSelectValue"
        />
        <SelectWithBottomSheet
          ref="reasonSelectRef"
          :choice-items="getReasonSelectItems"
          label="理由"
          v-model="reasonSelectValue"
        />
        <SelectWithDatePicker ref="dateSelectRef" label="期間" v-model="dateSelectValue" :is-required-mark="true" />
        <TextBox
          v-if="isFreeAreaUse"
          label="備考"
          :helper-text="getHelperText"
          v-model="noteValue"
          :rows="1"
          :max-length="getLimit"
        />
        <div class="contact-list-container__reset-container">
          <ButtonContainer label="リセット" type="text" class="reset-button" @click="resetForm"></ButtonContainer>
        </div>
      </div>
      <div class="contact-description">
        {{ getDescription }}
      </div>
      <ButtonContainer label="登録" class="submit-button" @click="handleSubmit"></ButtonContainer>
    </PageInner>
    <UserSelect :accounts="currentAccount.accounts" :is-all="currentAccount.isAll" v-model="showIdAddSheet" />
  </div>
</template>

<style lang="scss" scoped>
.date-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  margin-right: -16px;
  overflow: visible;

  &__text {
    // todo: [2024/12/17 PIVOT Nakayama Daigo] typography整理後variableに置き換え
    color: #000;
    font-size: 21px;
    font-style: normal;
    font-weight: 700;
    line-height: 130%; /* 27.3px */
    letter-spacing: -0.21px;
  }
}

.contact-list-container {
  display: flex;
  flex-direction: column;
  padding: 24px 16px;
  border-radius: 4px;
  border: 1px solid $color-gray-300-disabled;
  background: $color-white;
  gap: 32px;
  width: 100%;

  &__list {
    width: 100%;
  }

  &__reset-container {
    display: flex;
    justify-content: end;
    width: 100%;

    .reset-button {
      width: 64px;
      height: 32px;
    }
  }
}

.contact-description {
  display: flex;
  align-items: center;
  justify-content: center;
  color: $color-attention;
  padding-top: 32px;

  @include font-body-small-2;
}

.submit-button {
  width: 100%;
  margin-top: 16px;
}
</style>
