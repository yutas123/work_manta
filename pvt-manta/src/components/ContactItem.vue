<script setup>
import RadioButton from './RadioButton.vue'

const props = defineProps({
  label: {
    type: String,
    required: true,
  },
  value: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: false,
  },
})
</script>

<template>
  <div class="contactItem">
    <RadioButton :label="props.label" :value="props.value"></RadioButton>
    <span class="contactItem__text" v-if="props.description">
      {{ description }}
    </span>
  </div>
</template>

<style lang="scss" scoped>
.contactItem__text {
  display: inline-block;
  margin-left: 30px;
  @include font-body-small;
  white-space: pre-wrap;
}
</style>
