<script setup>
import CheckCardItemAccordion from './CheckCardItemAccordion.vue'

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  answer: {
    type: [Array, String],
    required: true,
  },
})
</script>

<template>
  <div class="checkCardItem">
    <div class="checkCardItem__title">{{ props.title }}</div>
    <div class="checkCardItem__answers">
      <template v-if="Array.isArray(props.answer)">
        <span v-for="item in props.answer" :key="item">{{ item }}</span>
      </template>
      <template v-else>
        <CheckCardItemAccordion :text="props.answer" />
      </template>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.checkCardItem {
  display: grid;
  gap: 8px 0;
  .checkCardItem__title {
    @include font-label-large;
  }
  .checkCardItem__answers {
    display: grid;
    gap: 8px 0;
    @include font-body-medium;
  }
}
</style>
