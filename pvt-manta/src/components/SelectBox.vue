<script setup>
import RequiredMark from '@/components/RequiredMark.vue'

const props = defineProps({
  items: {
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
</script>

<template>
  <v-select
    v-model="model"
    :items="props.items"
    :placeholder="props.placeholder"
    :density="props.small"
    :disabled="props.isDisabled"
    color="primary"
    variant="outlined"
    hide-details
    :error="props.isError"
  >
    <template v-if="props.label" v-slot:label>
      <div class="d-flex">
        <span>{{ props.label }}</span>
        <RequiredMark :isRequiredMark="props.isRequiredMark" />
      </div>
    </template>
  </v-select>
</template>
