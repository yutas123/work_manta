<script setup>
import { useTemplateRef, onMounted, ref, computed } from 'vue'
import IconContainer from './IconContainer.vue'

const props = defineProps({
  text: {
    type: String,
    required: true,
  },
})

const accordion = useTemplateRef('accordion')
const isOpen = ref(false)
const textHeight = ref(0)
const lineHeight = ref(0)

const open = () => {
  accordion.value.style.height = `${textHeight.value}px`
  isOpen.value = true
}

const isExpandable = computed(() => {
  return textHeight.value > lineHeight.value * 2 && !isOpen.value
})

onMounted(() => {
  const lineHeightStr = getComputedStyle(accordion.value).getPropertyValue('line-height')
  textHeight.value = accordion.value.clientHeight
  lineHeight.value = Math.floor(Number(lineHeightStr.slice(0, -2))) // "{n}px"が返るため、数値だけ切り出して少数切り捨て
  if (isExpandable.value) {
    accordion.value.style.height = `${lineHeight.value * 2}px`
  }
})
</script>

<template>
  <div class="checkCardItemAccordion">
    <div class="checkCardItemAccordion__text" :class="{ expandable: isExpandable }" ref="accordion">
      {{ props.text }}
    </div>
    <button class="checkCardItemAccordion__button" v-show="isExpandable && !isOpen" @click="open">
      <IconContainer type="arrowBottom" size="24" />
      <span>すべて表示</span>
    </button>
  </div>
</template>

<style lang="scss" scoped>
.checkCardItemAccordion {
  &__text {
    overflow-y: hidden;
    transition: all 0.4s ease;
  }
  &__button {
    display: flex;
    align-items: center;
    gap: 0 4px;
    margin-top: 4px;
    @include font-label-large-2;
    line-height: 1;
    color: $color-primary;
  }
}
.expandable {
  position: relative;
  &::after {
    content: '...';
    position: absolute;
    right: 0;
    bottom: 0;
    padding: 0 8px 0 16px;
    background-image: linear-gradient(90deg, rgba(255, 255, 255, 0) 15%, rgba(255, 255, 255, 1) 30%);
  }
}
</style>
