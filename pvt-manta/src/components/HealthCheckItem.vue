<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import CheckListTitle from '@/components/CheckListTitle.vue'
import RadioButton from '@/components/RadioButton.vue'
import CheckBox from '@/components/CheckBox.vue'
import TextBox from './TextBox.vue'
import BodyTemperature from './BodyTemperature.vue'

const props = defineProps({
  pattern: {
    type: Number,
    required: true,
    validator: val => [0, 1, 2, 3].includes(val),
  },
  hasFreearea: {
    type: Boolean,
    default: false,
  },
  choices: {
    type: Array,
    default: null,
    validator: array => array.every(el => 'label' in el && 'value' in el),
  },
  title: {
    type: String,
    required: true,
  },
  isRequiredMark: {
    type: Boolean,
    default: false,
  },
  answer: {
    type: Object,
    default: () => ({
      value: [],
      freearea: '',
    }),
    validator: obj => 'value' in obj && 'freearea' in obj,
  },
  isDisabled: {
    type: Boolean,
    default: false,
  },
})

const emits = defineEmits(['change-result'])

const questionPattern = {
  RADIO: 0,
  CHECK_BOX: 1,
  FREE_TEXT: 2,
  BODY_TEMPERATURE: 3,
}
const CHOICE_OTHER = 'CHOICE_OTHER_FREEAREA'

const choosedAnswer = ref()
const freeareaText = ref(props.answer.freearea)

const result = {
  answers: [],
  freearea: '',
}

const isOtherSelected = computed(() => {
  if (props.hasFreearea && choosedAnswer.value) {
    return choosedAnswer.value.includes(CHOICE_OTHER)
  }
  return false
})

const reset = () => {
  choosedAnswer.value = []
  freeareaText.value = ''
}

const patternName = computed(() => {
  switch (props.pattern) {
    case questionPattern.RADIO:
      return 'radio'
    case questionPattern.CHECK_BOX:
      return 'check-box'
    case questionPattern.FREE_TEXT:
      return 'free-text'
    case questionPattern.BODY_TEMPERATURE:
      return 'body-temperature'
  }
  return ''
})

onMounted(() => {
  switch (props.pattern) {
    case questionPattern.CHECK_BOX:
      choosedAnswer.value = props.answer.value
      if (props.answer.freearea) {
        choosedAnswer.value.push(CHOICE_OTHER)
      }
      break
    case questionPattern.RADIO:
    case questionPattern.FREE_TEXT:
    case questionPattern.BODY_TEMPERATURE:
      choosedAnswer.value = props.answer.value[0]
      if (props.pattern === questionPattern.RADIO && freeareaText.value) {
        choosedAnswer.value = CHOICE_OTHER
      }
      break
  }
})

watch([choosedAnswer, freeareaText], () => {
  switch (props.pattern) {
    case questionPattern.RADIO:
      result.answers = choosedAnswer.value === CHOICE_OTHER ? '' : choosedAnswer.value
      break
    case questionPattern.CHECK_BOX:
      result.answers = choosedAnswer.value.filter(el => el !== CHOICE_OTHER)
      break
    case questionPattern.FREE_TEXT:
    case questionPattern.BODY_TEMPERATURE:
      result.answers = choosedAnswer.value
      break
  }
  result.freearea = freeareaText.value
  emits('change-result', result)
})

defineExpose({
  reset,
})
</script>

<template>
  <div :class="['check-list-item', `check-list-item--${patternName}`]">
    <CheckListTitle
      v-if="props.pattern !== questionPattern.FREE_TEXT"
      :title="props.title"
      :is-required-mark="props.isRequiredMark"
    />

    <template v-if="props.pattern === questionPattern.RADIO || props.pattern === questionPattern.CHECK_BOX">
      <div class="check-list-item__inner">
        <!-- ラジオボタン（単一選択） -->
        <template v-if="props.pattern === questionPattern.RADIO">
          <v-radio-group hide-details v-model="choosedAnswer" :readonly="props.isDisabled">
            <RadioButton
              v-for="choice in props.choices"
              :key="choice"
              :label="choice.label"
              :value="choice.value"
              :isDisabled="props.isDisabled && choice.value !== choosedAnswer"
            />
            <RadioButton
              v-if="props.hasFreearea"
              label="その他・自由記述"
              :value="CHOICE_OTHER"
              :isDisabled="props.isDisabled && CHOICE_OTHER !== choosedAnswer"
            />
          </v-radio-group>
        </template>

        <!-- チェックボックス（複数選択） -->
        <template v-if="props.pattern === questionPattern.CHECK_BOX">
          <CheckBox
            v-for="choice in props.choices"
            :key="choice"
            :label="choice.label"
            :value="choice.value"
            v-model="choosedAnswer"
            :isDisabled="props.isDisabled && !choosedAnswer?.includes(choice.value)"
            :readonly="props.isDisabled"
          />
          <CheckBox
            v-if="props.hasFreearea"
            label="その他・自由記述"
            :value="CHOICE_OTHER"
            v-model="choosedAnswer"
            :isDisabled="props.isDisabled && !choosedAnswer?.includes(CHOICE_OTHER)"
            :readonly="props.isDisabled"
          />
        </template>
        <div class="check-list-item__free-area">
          <TextBox
            v-if="props.hasFreearea && isOtherSelected"
            label=""
            v-model="freeareaText"
            helper-text=""
            :rows="1"
            :isDisabled="props.isDisabled && !choosedAnswer?.includes(CHOICE_OTHER)"
            :readonly="props.isDisabled"
          />
        </div>
      </div>
    </template>

    <!-- 記述式 -->
    <template v-if="props.pattern === questionPattern.FREE_TEXT">
      <TextBox
        :label="props.title"
        v-model="choosedAnswer"
        helper-text="2000文字まで"
        :rows="1"
        :max-length="2000"
        :isDisabled="props.isDisabled && !choosedAnswer"
        :readonly="props.isDisabled"
      />
    </template>

    <!-- 体温 -->
    <template v-if="props.pattern === questionPattern.BODY_TEMPERATURE">
      <BodyTemperature :items="props.choices" v-model="choosedAnswer" :isDisabled="props.isDisabled" />
    </template>
  </div>
</template>

<style lang="scss" scoped>
.check-list-item {
  display: grid;
  &--radio,
  &--check-box {
    gap: 16px 0;
  }
  &--free-text,
  &--body-temperature {
    gap: 8px 0;
  }
  &__free-area {
    padding: 12px 0 0 24px;
  }
}
</style>
