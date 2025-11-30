<script setup>
import SelectBox from '@/components/SelectBox.vue'

const props = defineProps({
  items: {
    type: Array,
    required: true,
  },
  isRequiredMark: {
    type: Boolean,
    default: false,
  },
  label: {
    type: String,
    default: '',
  },
})

const model = defineModel()
</script>

<template>
  <div class="d-flex align-center">
    <SelectBox
      v-model="model"
      :label="props.label"
      :isRequiredMark="props.isRequiredMark"
      :items="props.items"
      class="select-box"
      item-title="label"
      item-value="value"
    />
    <span class="text">℃</span>
  </div>
</template>

<style lang="scss" scoped>
.select-box {
  flex: 0 0 128px;
  padding-right: 8px;
}
.text {
  @include font-label-large-2;
  color: $color-gray-900-primary;
}
</style>
