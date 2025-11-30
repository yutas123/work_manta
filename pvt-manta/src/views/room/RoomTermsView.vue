<script setup>
import { useRoute } from 'vue-router'
import { onMounted } from 'vue'
import { usePageDataStore } from '@/store'

import CommonTerms from '@/components/CommonTerms.vue'

// ダミーJSON
import roomTerms from '@/assets/json/roomTerms.json'

const route = useRoute()
const roomKey = route.query.key

onMounted(() => {
  usePageDataStore().update({
    pageTitle: 'ルーム',
    headerType: 'back',
    isShowBottomNav: false,
  })
})
</script>

<template>
  <CommonTerms
    title="ルーム 利用規約"
    :terms="roomTerms.terms"
    :next="`/room/detail?key=${roomKey}`"
    :showPrevButton="false"
  />
</template>
