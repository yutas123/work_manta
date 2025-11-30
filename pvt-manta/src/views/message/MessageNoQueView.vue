<script setup>
import { onMounted, ref } from 'vue'
import { usePageDataStore } from '@/store'
import PageInner from '@/components/PageInner.vue'
import NewsList from '@/components/NewsList.vue'

// ダミーデータ
import messageNoQueList from '@/assets/json/messageNoQueList'
import HiddenConfirmDialog from '@/components/HiddenConfirmDialog.vue'

const messages = messageNoQueList.noQue
const TYPE_QUESTIONNAIER = 1

const hiddenConfirmDialog = ref(false)

const onHiddenClicked = () => {
  hiddenConfirmDialog.value = true
}
const hiddenMessage = () => {
  hiddenConfirmDialog.value = false
}
const onLikeClicked = () => {}

onMounted(() => {
  usePageDataStore().update({
    headerType: 'back',
  })
})
</script>

<template>
  <PageInner>
    <NewsList
      v-for="message in messages"
      :key="message"
      :type="TYPE_QUESTIONNAIER"
      :is-show-name="true"
      :is-expire="true"
      :is-answer="false"
      :item-key="message.key"
      :name="message.name"
      :title="message.title"
      :body="message.body"
      :is-like="message.isLike"
      :date="message.date"
      :answer-limit="message.body.limit"
      :is-delete="message.isDelete"
      @hidden="onHiddenClicked"
      @like="onLikeClicked"
    />
  </PageInner>
  <HiddenConfirmDialog v-model="hiddenConfirmDialog" @hidden-message="hiddenMessage" />
</template>
