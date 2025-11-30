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
</script>

<template>
  <div class="radio">
    <v-radio color="primary" :disabled="props.isDisabled" :value="props.value" density="compact">
      <template v-slot:label>
        <span class="radio__label">
          {{ props.label }}
        </span>
      </template>
    </v-radio>
  </div>
</template>

<style lang="scss" scoped>
.radio {
  padding: 6px 0;
  &__label {
    color: $color-gray-900-primary;
  }
}
</style>
<style lang="scss">
label:has(.radio__label) {
  opacity: 1;
}
</style>
