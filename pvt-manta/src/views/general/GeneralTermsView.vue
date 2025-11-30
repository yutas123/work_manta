<script setup>
import { onMounted } from 'vue'
import { usePageDataStore } from '@/store'
import CommonTerms from '@/components/CommonTerms.vue'

// ダミーJSON
import selectTerms from '@/assets/json/selectTerms.json'

const pageDataStore = usePageDataStore()
const externalLink = 'https://xn--y8jl1nm041aulav72g.jp/' //ダミーURL

onMounted(() => {
  pageDataStore.update({
    headerType: 'login',
    isShowBottomNav: false,
  })
})
</script>

<template>
  <CommonTerms
    title="さくら連絡網 利用規約"
    :externalLink="externalLink"
    :terms="selectTerms.terms"
    :next="selectTerms.link"
  />
</template>
