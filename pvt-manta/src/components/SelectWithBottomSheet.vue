<script setup>
import { ref, onMounted } from 'vue'
import RequiredMark from '@/components/RequiredMark.vue'
import BottomSheet from '@/components/BottomSheet.vue'
import ContactItem from './ContactItem.vue'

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
const radioValue = ref(model.value ?? '')
const showBottomSheet = ref(false)

const updateSelectValue = () => {
  if (radioValue.value) {
    selectedValue.value = props.choiceItems.find(i => i.value == radioValue.value).name
    model.value = radioValue.value
  }
  showBottomSheet.value = false
}

const reset = (defaultValue) => {
  model.value = defaultValue ?? ''
  radioValue.value = defaultValue ?? ''
  selectedValue.value = defaultValue ? props.choiceItems.find(i => i.value == radioValue.value).name : ''
}

onMounted(() => {
  updateSelectValue()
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
    @click="showBottomSheet = true"
    readonly
  >
    <template v-if="props.label" v-slot:label>
      <div class="d-flex">
        <span>{{ props.label }}</span>
        <RequiredMark :isRequiredMark="props.isRequiredMark" />
      </div>
    </template>
  </v-select>
  <!-- Bottom Sheet -->
  <BottomSheet v-model="showBottomSheet" class="bottom-sheet">
    <div class="px-4">
      <div class="bottom-sheet__description">
        <h1>{{ label }}</h1>
        <p>報告の種類によって登録可能な時間が異なります。時間が過ぎると選択ができなくなりますのでご注意ください。</p>
      </div>
      <div class="bottom-sheet__hr"></div>
      <v-radio-group v-model="radioValue" class="bottom-sheet__select">
        <template v-for="(item, index) in choiceItems" :key="item">
          <ContactItem
            :label="item.name"
            :value="item.value"
            :description="descriptions[index]"
            @change="updateSelectValue"
          />
        </template>
      </v-radio-group>
    </div>
  </BottomSheet>
</template>

<style lang="scss" scoped>
.bottom-sheet {
  &__description {
    h1 {
      @include font-title-small-2;

      padding: 16px 0;
    }
    p {
      @include font-body-medium;
    }
  }
  &__hr {
    width: 100%;
    border-bottom: 1px solid #e0e0e0;
    padding-top: 16px;
  }
  &__select {
    padding: 16px 0;
  }
}
</style>
