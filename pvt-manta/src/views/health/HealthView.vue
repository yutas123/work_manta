<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { usePageDataStore } from '@/store'
import { format } from 'date-fns'
import ja from 'date-fns/locale/ja'
import { replaceDateDelimiter } from '@/utils/dateUtil'

import StudentNav from '@/components/StudentNav.vue'
import ButtonContainer from '@/components/ButtonContainer.vue'
import HealthCheckItem from '@/components/HealthCheckItem.vue'
import PageInner from '@/components/PageInner.vue'
import UserSelect from '@/components/UserSelect.vue'

import currentAccount from '@/assets/json/currentAccount.json'
import healthForm from '@/assets/json/healthForm.json'

const pageDataStore = usePageDataStore()
const router = useRouter()

const currentUser = currentAccount.accounts.find(el => el.isCurrent)
const userName = currentUser.nickName ? currentUser.nickName : currentUser.name

const formValues = healthForm.items.map(() => ref())
const formRef = ref(null)
const showIdAddSheet = ref(false)

const resetForm = () => {
  formRef.value.forEach(v => v.reset())
}

const handleChange = (newValue, index) => {
  formValues[index].value = newValue
}

const handleSubmit = () => {
  formValues.forEach(v => console.log(v.value))
  router.push({ path: '/health/calendar', query: {isSuccess: true} })
}

onMounted(() => {
  pageDataStore.update({
    pageTitle: '健康チェック',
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
          {{ format(replaceDateDelimiter(healthForm.date), 'M月d日（eee）', { locale: ja }) }}
        </span>
        <RouterLink to="/health/calendar">
          <ButtonContainer
            class="date-container__button"
            label="カレンダー"
            type="text"
            prepend-icon="calendar"
          ></ButtonContainer>
        </RouterLink>
      </div>
      <div class="check-list-container">
        <div v-for="(item, index) in healthForm.items" :key="item.id">
          <HealthCheckItem
            ref="formRef"
            v-model="formValues[index].value"
            :pattern="item.pattern"
            :has-freearea="item.hasFreearea"
            :choices="item.choices"
            :title="item.que.label"
            :is-required-mark="item.isReq"
            :answer="item.done"
            @change-result="newValue => handleChange(newValue, index)"
          />
        </div>
        <div class="check-list-container__reset-container">
          <ButtonContainer label="リセット" type="text" class="reset-button" @click="resetForm"></ButtonContainer>
        </div>
      </div>
      <div class="health-description">当日 {{ healthForm.limitTime }}まで</div>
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

.check-list-container {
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

  &__note {
    textarea {
      height: 56px !important;
    }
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

.health-description {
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
