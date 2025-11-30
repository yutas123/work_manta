<script setup>
const props = defineProps({
  count: {
    type: Number,
    required: true,
  },
})
</script>

<template>
  <span class="studentLabel" v-show="props.count">{{ props.count }}</span>
</template>

<style lang="scss" scoped>
.studentLabel {
  display: inline-block;
  height: 21px;
  padding: 0 6px;
  @include font-label-small-2;
  line-height: 21px;
  color: $color-white;
  border-radius: 32px;
  background-color: $color-gray-500-placeholder;
}
</style>
