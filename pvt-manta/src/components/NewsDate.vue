<script setup>
import { format } from 'date-fns'
import ja from 'date-fns/locale/ja'
import { replaceDateDelimiter } from '@/utils/dateUtil'

const props = defineProps({
  date: {
    type: String,
    require: true,
  },
})

const formatDate = format(replaceDateDelimiter(props.date), 'yyyy/M/d(eee) HH:mm', { locale: ja })
</script>

<template>
  <span class="newsDate-label">
    {{ formatDate }}
  </span>
</template>

<style lang="scss" scoped>
.newsDate-label {
  @include font-label-small;
  color: $color-gray-700-secondary;
}
</style>
