<script setup>
import { ref } from 'vue'
import { format } from 'date-fns'
import ja from 'date-fns/locale/ja'
import { replaceDateDelimiter } from '@/utils/dateUtil'

import RoomCard from './RoomCard.vue'
import ButtonContainer from './ButtonContainer.vue'
import TextBox from './TextBox.vue'

const accordionValue = ref(true)
const commentValue = ref()

const props = defineProps({
  item: {
    type: Object,
  }, //IF定義書roomDetail参照
})

function formatDate(date) {
  return format(replaceDateDelimiter(date), 'yyyy/M/d(eee) HH:mm', { locale: ja })
}

const emits = defineEmits(['edit', 'delete', 'post'])
const onEdit = () => {
  emits('edit')
}
const onDelete = () => {
  emits('delete')
}
const onPost = () => {
  emits('post', commentValue.value)
  commentValue.value = null
}
</script>

<template>
  <RoomCard
    @edit="onEdit"
    :userName="props.item.name"
    :userColor="props.item.color"
    :text="props.item.body"
    :date="formatDate(props.item.date)"
    :isThread="true"
    :isMe="props.item.isMe"
    :hasComment="Boolean(props.item.child.length)"
  />

  <template v-for="(childItem, index) in props.item.child" :key="childItem">
    <RoomCard
      v-if="props.item.child.length < 4 || index === 0 || index === props.item.child.length - 1 || !accordionValue"
      @delete="onDelete"
      :userName="childItem.name"
      :userColor="childItem.color"
      :text="childItem.body"
      :date="formatDate(childItem.date)"
      :isThread="false"
      :isMe="childItem.isMe"
    />
    <ButtonContainer
      v-if="props.item.child.length >= 4 && index === props.item.child.length - 2 && accordionValue"
      type="text"
      :label="props.item.child.length + '件すべてのコメントを表示'"
      @click="accordionValue = false"
    />
  </template>

  <TextBox
    v-if="props.item.isComment"
    v-model="commentValue"
    label="コメント"
    helperText=""
    :rows="1"
    appendInnerIcon="navContact"
    @click-icon="onPost"
  />
</template>

<style lang="scss" scoped></style>
