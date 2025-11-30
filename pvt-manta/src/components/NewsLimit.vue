<script setup>
import { format } from 'date-fns'
import { replaceDateDelimiter } from '@/utils/dateUtil'

const props = defineProps({
  date: {
    type: String,
    required: true,
  },
  isAnswer: {
    type: Boolean,
  },
  isExpire: {
    type: Boolean,
    default: false,
  },
})

const formatDate = format(replaceDateDelimiter(props.date), 'yyyy/M/d HH:mm')
</script>
<template>
  <div :class="['newsLimit', { newsLimit__expired: !props.isExpire }]">
    <v-chip
      :color="isAnswer ? 'gray500_placeholder' : 'primary'"
      variant="flat"
      size="x-small"
      class="newsLimit__label"
    >
      {{ isAnswer ? '回答済' : '未回答' }}
    </v-chip>
    <div v-if="isExpire" :class="{ newsLimit__unAnswerd: !props.isAnswer }">
      <span class="font-weight-regular">回答期限：</span>
      <span>{{ formatDate }}</span>
    </div>
    <template v-else>
      <span>回答期限切れ</span>
    </template>
  </div>
</template>

<style lang="scss" scoped>
.newsLimit {
  display: flex;
  flex-direction: column;
  gap: 8px;
  @include font-label-large;
  color: $color-gray-900-primary;
  &__expired {
    flex-direction: row;
    gap: 10px;
    color: $color-gray-500-placeholder;
    font-weight: bold;
  }
  &__label {
    width: fit-content;
    font-size: 9px;
    font-weight: bold;
    line-height: 1;
  }
  &__unAnswerd {
    color: $color-primary;
    font-weight: bold;
  }
}
</style>
