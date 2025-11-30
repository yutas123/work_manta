<script setup>
import ButtonContainer from './ButtonContainer.vue'
import IconButton from './IconButton.vue'

const props = defineProps({
  month: {
    type: String,
    required: true,
  },
  isNowButtonDisabled: {
    type: Boolean
  },
})

const emits = defineEmits(['onNowClick', 'onMonthClick'])

const handleNowClick = () => {
  emits('onNowClick')
}

const handleMonthClick = () => {
  emits('onMonthClick')
}
</script>

<template>
  <div class="calender-month-item" :class="{ 'bg-primary100': props.onTheDay }">
    <div class="calender-month-item__left">
      <span>{{ props.month }}月</span>
      <IconButton type="arrowClosed" color="gray700_secondary" iconSize="16" size="32" :onclick="handleMonthClick" />
    </div>
    <div class="calender-month-item__right">
      <ButtonContainer
        class="calender-month-item__right__button"
        label="今日"
        type="outlined"
        size="small"
        prependIcon="calendar"
        :isDisabled="props.isNowButtonDisabled"
        :onclick="handleNowClick"
      />
    </div>
  </div>
</template>

<style scoped lang="scss">
.calender-month-item {
  width: 100%;
  height: 64px;
  border-bottom: 1px solid $color-gray-300-disabled;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  &__left {
    display: flex;
    align-items: center;
    @include font-title-large-2;
  }

  &__right__button {
    min-height: 32px;
    width: 60px;
  }
}
</style>

<style lang="scss">
.v-btn--disabled.v-btn--variant-elevated .v-btn__overlay {
  opacity: 0 !important;
}
</style>
