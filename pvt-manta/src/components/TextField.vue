<script setup>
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
    default: '',
  },
  isDisabled: {
    type: Boolean,
    default: false,
  },
  small: {
    type: Boolean,
    default: false,
  },
  hasError: {
    type: Boolean,
    default: false,
  },
  appendInnerIcon: {
    type: String,
    default: '',
  },
})

const model = defineModel()
const emit = defineEmits(['clickIcon'])
const onClickIcon = () => {
  emit('clickIcon')
}
</script>

<template>
  <v-text-field
    v-model="model"
    :hint="props.helperText"
    persistent-hint
    :disabled="props.isDisabled"
    :density="small ? 'compact' : 'default'"
    color="primary"
    bg-color="white"
    variant="outlined"
    :error="hasError"
    :hide-details="!props.helperText"
  >
    <template v-slot:label v-if="props.label">
      <div class="d-flex">
        <span>{{ props.label }}</span>
        <RequiredMark :isRequiredMark="props.isRequiredMark" />
      </div>
    </template>
    <template v-slot:append-inner v-if="appendInnerIcon">
      <IconContainer :type="appendInnerIcon" @click="onClickIcon" class="opacity-100" />
    </template>
  </v-text-field>
</template>

<style lang="scss" scoped></style>
