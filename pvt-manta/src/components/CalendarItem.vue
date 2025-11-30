<script setup>
import LabelHealthCheck from '@/components/LabelHealthCheck.vue'
import LabelContact from '@/components/LabelContact.vue'
import CalendarDate from '@/components/CalendarDate.vue'

const props = defineProps({
  contactItems: {
    type: Array,
    default: () => [],
  },
  isHealthCheck: {
    type: Boolean, // true: LabelHealthCheck, false: LabelContact
    default: false,
  },
  date: {
    type: String,
    required: true,
  },
  day: {
    type: String,
    required: true,
  },
  onTheDay: {
    type: Boolean,
    default: false,
  },
  registered: {
    type: Boolean,
    default: false,
  },
  isCheck: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <div class="calendarItem" :class="{ 'bg-primary100': props.onTheDay }">
    <div class="wrapper">
      <!--健康チェック-->
      <template v-if="props.isHealthCheck">
        <CalendarDate :date="props.date" :day="props.day" class="wrapper__date" />
        <LabelHealthCheck :registered="props.registered" :isCheck="props.isCheck" class="wrapper__label" />
      </template>
      <!--学校への連絡-->
      <template v-else>
        <CalendarDate class="wrapper__date" :date="props.date" :day="props.day" />
        <LabelContact :contactItems="props.contactItems" class="wrapper__label" />
      </template>
    </div>
  </div>
</template>

<style scoped lang="scss">
.calendarItem {
  width: 100%;
  min-height: 72px;
  border-bottom: 1px solid $color-gray-300-disabled;
  .wrapper {
    display: flex;
    padding: 16px;
    &__date {
      flex: 1;
    }
    &__label {
      flex: 2;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
  }
}
</style>
