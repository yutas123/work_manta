<script setup>
import { ref, onMounted } from 'vue'
import RequiredMark from '@/components/RequiredMark.vue'
import DatePicker from './DatePicker.vue'
import { format } from 'date-fns'
import IconContainer from './IconContainer.vue'

const props = defineProps({
  choiceItems: {
    type: Array,
    default: () => [],
  },
  descriptions: {
    type: Array,
    default: () => [],
  },
  label: {
    type: String,
    defalt: '',
  },
  isRequiredMark: {
    type: Boolean,
    default: false,
  },
  placeholder: {
    type: String,
    default: '',
  },
  value: {
    type: String,
    default: '',
  },
  small: {
    type: String,
    default: 'default',
  },
  isDisabled: {
    type: Boolean,
    default: false,
  },
  isError: {
    type: Boolean,
    default: false,
  },
})

// エラー表示
const model = defineModel()
const selectedValue = ref('')
const showDatePicker = ref(false)

const updateSelectValue = newValue => {
  if (newValue) {
    selectedValue.value = `${format(newValue[0], 'M月d日')} - ${format(newValue[newValue.length - 1], 'M月d日')}`
    model.value = newValue
  }
}

const reset = () => {
  selectedValue.value = ''
  model.value = ''
}

onMounted(() => {
  updateSelectValue(model.value)
})

defineExpose({
  reset
})
</script>

<template>
  <v-select
    v-model="selectedValue"
    :placeholder="props.placeholder"
    :density="props.small"
    :disabled="props.isDisabled"
    color="primary"
    variant="outlined"
    hide-details
    :error="props.isError"
    @click="showDatePicker = true"
    readonly
    menu-icon=""
  >
    <template #append-inner>
      <IconContainer type="calendar" color="primary" />
    </template>
    <template v-if="props.label" v-slot:label>
      <div class="d-flex">
        <span>{{ props.label }}</span>
        <RequiredMark :isRequiredMark="props.isRequiredMark" />
      </div>
    </template>
  </v-select>
  <DatePicker v-model="showDatePicker" @submit="updateSelectValue"> </DatePicker>
</template>
