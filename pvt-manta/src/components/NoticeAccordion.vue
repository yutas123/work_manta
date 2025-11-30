<script setup>
import NoticeAccordionItem from './NoticeAccordionItem.vue'

const props = defineProps({
  notices: {
    type: Array, // [{date: String, title: String, body: Array}]
    required: true,
  },
})
</script>

<template>
  <ul class="noticeAccordion">
    <template v-for="notice in props.notices" :key="notice">
      <li class="noticeAccordion__list">
        <NoticeAccordionItem :date="notice.date" :title="notice.title" :body="notice.body" :is-open="notice.isOpen" />
      </li>
    </template>
  </ul>
</template>

<style lang="scss" scoped>
.noticeAccordion {
  display: flex;
  flex-direction: column;
  gap: 0 20px;
  width: 100%;
  &__list {
    list-style: none;
    border-bottom: 1px solid $color-gray-300-disabled;
  }
}
</style>
