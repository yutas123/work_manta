<script setup>
import { ref, computed } from 'vue'
import { format } from 'date-fns'
import ButtonContainer from './ButtonContainer.vue'
import CommonDialog from './CommonDialog.vue'

const emits = defineEmits(['submit'])
const dialog = defineModel()

const startDate = ref()
const endDate = ref()
const selectedDate = ref([])

const update = () => {
  if (Array.isArray(selectedDate.value)) {
    if (selectedDate.value.length) {
      startDate.value = selectedDate.value.at(0)
      endDate.value = selectedDate.value.at(-1)
    } else {
      startDate.value = null
      endDate.value = null
    }
  }
}

const displaySelectedDate = computed(() => {
  if (startDate.value && endDate.value) {
    if (startDate.value === endDate.value) {
      return format(startDate.value, 'M月d日')
    } else {
      return `${format(startDate.value, 'M月d日')} - ${format(endDate.value, 'M月d日')}`
    }
  } else {
    return '日付を選択'
  }
})

const close = () => {
  dialog.value = false
}
const submit = () => {
  emits('submit', [...selectedDate.value])
  close()
}
</script>

<template>
  <CommonDialog v-model="dialog">
    <v-date-picker title="選択中" multiple="range" v-model="selectedDate" @update:model-value="update" max-width="320">
      <template #header>
        <div class="selectedDate">
          {{ displaySelectedDate }}
        </div>
      </template>
      <template #actions>
        <div class="buttonWrapper">
          <ButtonContainer type="outlined" label="キャンセル" class="buttonWrapper__button" @click="close" />
          <ButtonContainer
            type="outlined"
            label="保存"
            class="buttonWrapper__button"
            @click="submit"
            :is-disabled="!startDate && !endDate"
          />
        </div>
      </template>
    </v-date-picker>
  </CommonDialog>
</template>

<style lang="scss" scoped>
.selectedDate {
  padding: 0 24px;
  @include font-headline-large-2;
  color: $color-gray-700-secondary;
}
.buttonWrapper {
  display: flex;
  gap: 0 16px;
  width: calc(100% + 24px);
  margin: 0 -12px -12px;
  padding: 16px;
  border-top: 1px solid $color-gray-300-disabled;
  &__button {
    margin: 0;
    margin-inline-end: 0 !important;
    flex: 0 0 calc(50% - 8px);
  }
}
</style>
