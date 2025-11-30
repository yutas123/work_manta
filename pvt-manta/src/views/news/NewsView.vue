<script setup>
import NoticeAccordion from '@/components/NoticeAccordion.vue'
import { onMounted } from 'vue'

// ダミーJSON
import systemInfoList from '@/assets/json/systemInfoList.json'
import { usePageDataStore } from '@/store'
import PageInner from '@/components/PageInner.vue'

const news = systemInfoList.news

onMounted(() => {
  usePageDataStore().update({
    pageTitle: 'お知らせ',
  })
})
</script>

<template>
  <PageInner>
    <NoticeAccordion :notices="news" />
  </PageInner>
</template>
