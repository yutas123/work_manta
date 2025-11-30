<script setup>
import { ref, computed } from 'vue'
import { format } from 'date-fns'
import { replaceDateDelimiter } from '@/utils/dateUtil'

import IconContainer from './IconContainer.vue'

const props = defineProps({
  date: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  body: {
    type: Array, // [{link: String, style: String, text: String}]
    required: true,
  },
  isOpen: {
    type: Boolean,
    default: false,
  },
})

const formattedHtml = computed(() => {
  let html = ''
  props.body.forEach(el => {
    const tag = el.link ? 'a' : 'span'
    const attr = `href="javascript:OpenAnotherBrowser(${el.link})"`
    const text = el.text.replaceAll('\n', '<br />')
    html += `<${tag} ${el.link ? attr : ''} style="${el.style}">${text}</${tag}>`
  })
  return html
})

const isOpened = ref(props.isOpen)

const toggleAccordion = () => {
  isOpened.value = !isOpened.value
}
</script>

<template>
  <div :class="['noticeAccordionItem', { 'noticeAccordionItem--active': props.isOpen }]" @click="toggleAccordion">
    <div class="noticeAccordionHead">
      <span class="noticeAccordionHead__date">{{ format(replaceDateDelimiter(props.date), 'yyyy/M/d') }}</span>
      <span class="noticeAccordionHead__title">{{ props.title }}</span>
    </div>
    <div class="noticeAccordionBody">
      <div
        class="noticeAccordionBody__text"
        :class="{ 'noticeAccordionBody__text--open': isOpened }"
        v-html="formattedHtml"
      ></div>
      <IconContainer :type="isOpened ? 'arrowTop' : 'arrowBottom'" size="24" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.noticeAccordionItem {
  display: flex;
  flex-direction: column;
  gap: 8px 0;
  padding: 20px;
  &--active {
    background-color: $color-primary-50;
  }
}
.noticeAccordionHead {
  display: flex;
  flex-direction: column;
  gap: 8px 0;
  &__date {
    @include font-label-small;
    color: $color-gray-700-secondary;
  }
  &__title {
    @include font-body-medium-2;
    color: $color-gray-900-primary;
  }
}
.noticeAccordionBody {
  display: flex;
  gap: 0 8px;
  justify-content: space-between;
  transition: all 0.5s ease;
  max-height: var(--truncated-height, auto);
  &--expanded {
    max-height: var(--expanded-height, auto);
  }
  &__text {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    @include font-body-medium;
    color: $color-gray-900-primary;
    &--open {
      -webkit-line-clamp: initial;
    }
  }
}
</style>
