<script setup>
import { useRoute } from 'vue-router'
import { ref, computed, onMounted } from 'vue'
import { usePageDataStore } from '@/store'
import { format, parse, addDays, endOfDay } from 'date-fns'
import ja from 'date-fns/locale/ja'
import { replaceDateDelimiter } from '@/utils/dateUtil'

import CheckCard from '@/components/CheckCard.vue'
import CommonDialog from '@/components/CommonDialog.vue'
import ButtonContainer from '@/components/ButtonContainer.vue'
import SnackBar from '@/components/SnackBar.vue'
import PageInner from '@/components/PageInner.vue'
import SelectWithBottomSheet from '@/components/SelectWithBottomSheet.vue'
import SelectWithDatePicker from '@/components/SelectWithDatePicker.vue'
import TextBox from '@/components/TextBox.vue'

// ダミーデータJSON
import schoolCalendarDetail from '@/assets/json/schoolCalendarDetail.json'
import schoolForm from '@/assets/json/schoolForm.json'

const pageDataStore = usePageDataStore()

const route = useRoute()

const key = route.query?.key
const isEditMode = ref(false)
const showDeleteDialog = ref(false)
const snackbarVisible = ref(false)
const selectDetailData = ref()
const headlineSelectValue = ref(schoolForm.items.flatMap(i => i.label)[0].value ?? '')
const reasonSelectValue = ref('')
const dateSelectValue = ref()
const noteValue = ref('')

const headlineSelectRef = ref(null)
const reasonSelectRef = ref(null)
const dateSelectRef = ref(null)

const resetForm = () => {
  noteValue.value = ''
  dateSelectRef.value.reset()
  reasonSelectRef.value.reset()
  headlineSelectRef.value.reset(schoolForm.items.flatMap(i => i.label)[0].value)
}

const getStatus = computed(() => data => {
  // note: confirmed: 先生確認済み, expired: 期限切れ, active: 削除/編集可能
  return data.isCheck ? 'confirmed' : data.isEdit ? 'active' : 'expired'
})

const getPeriod = computed(() => data => {
  return data.recode.find(d => d.label == '期間')?.value ?? ''
})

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

const handleSubmit = () => {
  console.log('内容' + headlineSelectValue.value)
  console.log('理由' + reasonSelectValue.value)
  console.log('期間' + dateSelectValue.value)
  console.log('備考' + noteValue.value)
}

const toggleEditMode = item => {
  selectDetailData.value = item ?? {}
  if (selectDetailData.value) {
    if (schoolForm.done.items) headlineSelectValue.value = schoolForm.done.items
    if (schoolForm.done.choices) reasonSelectValue.value = schoolForm.done.choices
    if (schoolForm.done.freearea) noteValue.value = schoolForm.done.freearea
    if (schoolForm.done.period.length) {
      const startDate = replaceDateDelimiter(schoolForm.done.period[0])
      const endDate = replaceDateDelimiter(schoolForm.done.period[1])
      const dates = []
      let currentDate = startDate

      while (currentDate <= endDate) {
        dates.push(new Date(currentDate))
        currentDate = addDays(currentDate, 1)
      }
      dates.push(endOfDay(endDate))

      dateSelectValue.value = dates
    }
  }
  isEditMode.value = !isEditMode.value
}

const dialogOpen = item => {
  selectDetailData.value = item
  showDeleteDialog.value = true
}

const dialogClose = () => {
  showDeleteDialog.value = false
}

const detailDelete = () => {
  console.log(selectDetailData.value.key + ': delete')
  snackbarVisible.value = true
  dialogClose()
}

onMounted(() => {
  pageDataStore.update({
    headerType: 'back',
  })
})
</script>

<template>
  <PageInner>
    <div class="school-calender-detail">
      <div class="school-calender-detail__date">
        {{ format(replaceDateDelimiter(schoolCalendarDetail.date), 'M月d日（eee）', { locale: ja }) }}
      </div>
      <template v-if="!isEditMode">
        <div v-for="item in schoolCalendarDetail.items" :key="item.key" class="pb-4">
          <CheckCard
            :title="item.title"
            :status="getStatus(item)"
            :questions="
              item.recode.map(r => {
                return { title: r.label, answers: r.value }
              })
            "
            :reply="item.reply"
            :enter-date="item.enterDate"
            @edit="toggleEditMode(item)"
            @delete="dialogOpen(item)"
          />
        </div>
      </template>
      <template v-else>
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
      <CommonDialog title="削除確認" v-model="showDeleteDialog" class="dialog">
        <div class="dialog__body">
          <span class="dialog__body__description">
            欠席登録
            <br />
            {{ getPeriod(selectDetailData) }}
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
      <SnackBar class="school-calender-detail__snackbar" v-model="snackbarVisible" text="登録が一件削除されました" />
    </div>
  </PageInner>
</template>

<style lang="scss" scoped>
.school-calender-detail {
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
