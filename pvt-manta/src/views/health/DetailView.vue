<script setup>
import { useRoute } from 'vue-router'
import { ref, onMounted, computed } from 'vue'
import { usePageDataStore } from '@/store'
import { format } from 'date-fns'
import ja from 'date-fns/locale/ja'
import { replaceDateDelimiter } from '@/utils/dateUtil'

import CheckCard from '@/components/CheckCard.vue'
import CommonDialog from '@/components/CommonDialog.vue'
import ButtonContainer from '@/components/ButtonContainer.vue'
import SnackBar from '@/components/SnackBar.vue'
import HealthCheckItem from '@/components/HealthCheckItem.vue'
import PageInner from '@/components/PageInner.vue'

// ダミーデータJSON
import healthCalendarDetail from '@/assets/json/healthCalendarDetail.json'
import healthForm from '@/assets/json/healthForm.json'

const pageDataStore = usePageDataStore()

const route = useRoute()

const key = route.query?.key
const isEditMode = ref(false)
const isDeleteDialogVisible = ref(false)
const snackbarVisible = ref(false)
const answerList = healthCalendarDetail.items.recode.map(r => {
  return {
    title: r.label,
    answers: r.value,
  }
})

const formValues = healthForm.items.map(() => ref())
const formRef = ref(null)

const resetForm = () => {
  formRef.value.forEach(v => v.reset())
}

const toggleEditMode = () => {
  isEditMode.value = !isEditMode.value
}

const dialogOpen = () => {
  isDeleteDialogVisible.value = true
}

const dialogClose = () => {
  isDeleteDialogVisible.value = false
}

const detailDelete = () => {
  console.log(key + ': delete')
  snackbarVisible.value = true
  dialogClose()
}

const handleChange = (newValue, index) => {
  formValues[index].value = newValue
}

const handleSubmit = () => {
  formValues.forEach(v => console.log(v.value))
}

const getStatus = computed(() => data => {
  // note: confirmed: 先生確認済み, active: 削除/編集可能, inactive: 削除/編集不可 非表示
  return data.isCheck ? 'confirmed' : data.isEdit ? 'active' : 'inactive'
})

onMounted(() => {
  pageDataStore.update({
    pageTitle: '',
    headerType: 'back',
  })
})
</script>

<template>
  <PageInner>
    <div class="health-calender-detail">
      <div class="health-calender-detail__date">
        {{ format(replaceDateDelimiter(healthCalendarDetail.date), 'M月d日（eee）', { locale: ja }) }}
      </div>
      <template v-if="!isEditMode">
        <CheckCard
          :status="getStatus(healthCalendarDetail.items)"
          :questions="answerList"
          @edit="toggleEditMode"
          @delete="dialogOpen"
        />
      </template>
      <template v-else>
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
        <div class="action-button-container">
          <ButtonContainer
            type="outlined"
            label="キャンセル"
            class="cancel-button"
            @click="toggleEditMode"
          ></ButtonContainer>
          <ButtonContainer label="登録" class="submit-button" @click="handleSubmit"></ButtonContainer>
        </div>
      </template>
      <CommonDialog title="削除確認" v-model="isDeleteDialogVisible" class="dialog">
        <div class="dialog__body">
          <span class="dialog__body__description">
            健康チェック
            <br />
            {{ format(replaceDateDelimiter(healthCalendarDetail.date), 'yyyy/M/d', { locale: ja }) }}
            <br />
            を削除しますか？
          </span>
          <div class="dialog__body__actions">
            <ButtonContainer
              class="dialog__body__actions__button"
              type="outlined"
              label="キャンセル"
              @click="dialogClose"
            />
            <ButtonContainer
              class="dialog__body__actions__button"
              type="outlined"
              label="削除"
              color="attention"
              @click="detailDelete"
            />
          </div>
        </div>
      </CommonDialog>
      <SnackBar class="health-calender-detail__snackbar" v-model="snackbarVisible" text="登録が一件削除されました" />
    </div>
  </PageInner>
</template>

<style lang="scss" scoped>
.health-calender-detail {
  padding: 16px;
  position: relative;
  &__date {
    @include font-title-small-2;
    padding-bottom: 24px;
  }
}

.dialog {
  &__body {
    padding: 16px;
    padding-top: 0;
    &__description {
      @include font-body-small;
      line-height: 32px;
    }

    &__actions {
      display: flex;
      gap: 16px;
      padding-top: 16px;

      &__button {
        flex: 1;
      }
    }
  }
}

.check-list-container {
  display: flex;
  flex-direction: column;
  padding: 24px 16px 16px;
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

.action-button-container {
  display: flex;
  margin-top: 16px;
  gap: 16px;
  .submit-button,
  .cancel-button {
    flex: 1;
  }
}
</style>
