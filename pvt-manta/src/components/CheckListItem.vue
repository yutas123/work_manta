<script setup>
import { ref } from 'vue'
import CheckListTitle from '@/components/CheckListTitle.vue'
import RadioButton from '@/components/RadioButton.vue'
import CheckBox from '@/components/CheckBox.vue'
import TextField from './TextField.vue'

const props = defineProps({
  isSingleSelect: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
    default: '',
  },
  items: {
    type: Array,
    required: true,
  },
  isRequiredMark: {
    type: Boolean,
    default: false,
  },
  isDisabled: {
    type: Boolean,
    default: false,
  },
})

const model = defineModel()
const checkBoxValue = ref([])
const radioValue = ref()
const textFieldValue = ref('')
const isCheckedOther = ref(false)

const update = () => {
  if (props.isSingleSelect) {
    model.value = radioValue.value
  } else {
    model.value = [...checkBoxValue.value]
    if (isCheckedOther.value) {
      model.value.push(textFieldValue.value)
    }
  }
}

function handleCheckboxChange(index) {
  if (index === props.items.length - 1) {
    isCheckedOther.value = !isCheckedOther.value
    update()
  }
}
</script>

<template>
  <div class="select select--single select--multiple">
    <CheckListTitle :title="props.title" :isRequiredMark="props.isRequiredMark" />
    <div class="select__radio select__radio--single select__radio--multiple">
      <template v-if="isSingleSelect">
        <v-radio-group hide-details v-model="radioValue" @update:model-value="update">
          <template v-for="(item, index) in props.items" :key="index">
            <RadioButton :label="item.label" :value="item.value" :isDisabled="props.isDisabled" class="check-label" />
          </template>
        </v-radio-group>
      </template>
      <template v-else>
        <template v-for="(item, index) in props.items" :key="index">
          <CheckBox
            v-model="checkBoxValue"
            :label="item.label"
            :value="item.value"
            :disabled="props.isDisabled"
            class="check-label"
            @update:model-value="update"
            @change="handleCheckboxChange(index)"
          />
          <template v-if="index === props.items.length - 1">
            <TextField v-if="isCheckedOther" v-model="textFieldValue" class="pl-6" hide-details />
          </template>
        </template>
      </template>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.select {
  &__radio {
    padding: 7px 39px 0 8px;
    &--multiple {
      padding: 7px 0 0 8px;
    }
  }
}
.check-label {
  color: $color-gray-900-primary;
}
</style>
