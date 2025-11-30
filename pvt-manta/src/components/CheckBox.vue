<script setup>
const props = defineProps({
  label: {
    type: String,
    required: true,
  },
  value: {
    type: String,
    required: true,
  },
  isDisabled: {
    type: Boolean,
    default: false,
  },
})
const model = defineModel({
  default: () => []
})
const update = value => {
  if (value) {
    model.value.push(props.value)
  } else {
    model.value = model.value.filter(el => el !== props.value)
  }
}
</script>

<template>
  <v-checkbox
    @update:model-value="update"
    v-model="model"
    color="primary"
    :value="props.value"
    hide-details
    density="compact"
    :disabled="props.isDisabled"
  >
    <template v-slot:label>
      <span class="check__label">
        {{ props.label }}
      </span>
    </template>
  </v-checkbox>
</template>

<style lang="scss">
label:has(.check__label) {
  opacity: 1;
  color: $color-gray-900-primary;
}
</style>
