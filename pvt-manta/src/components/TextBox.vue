<script setup>
import { ref } from 'vue'
import RequiredMark from '@/components/RequiredMark.vue'
import IconContainer from './IconContainer.vue'

const props = defineProps({
  label: {
    type: String,
    default: '',
  },
  isRequiredMark: {
    type: Boolean,
    default: false,
  },
  helperText: {
    type: String,
    default: 'HelperText',
  },
  isDisabled: {
    type: Boolean,
    default: false,
  },
  rows: {
    type: Number,
    default: 5,
  },
  appendInnerIcon: {
    type: String,
    default: '',
  },
  maxLength: {
    type: Number,
  },
})

const model = defineModel()
const emit = defineEmits(['clickIcon'])
const onClickIcon = () => {
  emit('clickIcon')
}

// エラー表示
const hasInteracted = ref(false)
function onBlur() {
  if (props.isRequiredMark) hasInteracted.value = true
}
</script>

<template>
  <v-textarea
    v-model="model"
    :class="['custom-text-field', { 'no-label': !props.label }]"
    :hint="props.helperText"
    :disabled="isDisabled"
    variant="outlined"
    color="primary"
    :error="hasInteracted"
    @blur="onBlur"
    :hide-details="!props.helperText"
    :rows="rows"
    :maxlength="props.maxLength"
    persistent-hint
    auto-grow
  >
    <template v-slot:label>
      <div class="d-flex">
        <span>{{ props.label }}</span>
        <RequiredMark :isRequiredMark="props.isRequiredMark" />
      </div>
    </template>
    <template v-slot:append-inner v-if="appendInnerIcon">
      <IconContainer :type="appendInnerIcon" @click="onClickIcon" class="opacity-100" />
    </template>
  </v-textarea>
</template>

<style lang="scss">
.no-label .v-label.v-field-label {
  display: none !important; /* ラベルそのものを非表示 */
}

/* インナーアイコンを右下に配置 */
.custom-text-field .v-input__control {
  position: relative;
}
.custom-text-field .v-icon {
  position: absolute;
  bottom: 16px;
  right: 12px;
}
</style>
