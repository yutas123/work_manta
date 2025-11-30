<script setup>
import { ref } from 'vue'
import { usePageDataStore } from '@/store/index'

import AppHeader from '@/components/AppHeader.vue'
import BottomNavigation from './components/BottomNavigation.vue'
import DrawerMenu from './components/DrawerMenu.vue'

// ダミーJSON
import footerMenu from '@/assets/json/footerMenu.json'
import transAdmin from '@/assets/json/transAdmin.json'
import selectLang from '@/assets/json/selectLang.json'

const drawer = ref(false)
const pageData = usePageDataStore()

const onSelectLanguage = val => {
  console.log('onSelectLang', val)
}
</script>

<template>
  <v-app>
    <DrawerMenu
      v-model="drawer"
      @close="drawer = false"
      :admin-links="transAdmin.transAdmin"
      :languages="selectLang.langs"
      @select-lang="onSelectLanguage"
    />
    <AppHeader
      v-if="pageData.isShowHeader"
      @drawer="drawer = !drawer"
      :type="pageData.headerType"
      :title="pageData.pageTitle"
      :languages="selectLang.langs"
      @select-lang="onSelectLanguage"
    />
    <v-main class="custom-v-main">
      <RouterView />
    </v-main>
    <BottomNavigation
      v-if="pageData.isShowBottomNav"
      :home="footerMenu.message"
      :health-check="footerMenu.health"
      :contact="footerMenu.school"
      :room="footerMenu.room"
      :path="$route.path"
    />
  </v-app>
</template>

<style lang="scss" scoped>
.custom-v-main {
  transition: none;
}
</style>
