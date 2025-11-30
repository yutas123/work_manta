<script setup>
import { ref } from 'vue'
import IconButton from './IconButton.vue'
import SelectLanguage from './SelectLanguage.vue'
import DrawerMenuItem from './DrawerMenuItem.vue'
import DrawerLoginSetting from './DrawerLoginSetting.vue'
import CommonDialog from './CommonDialog.vue'
import ButtonContainer from './ButtonContainer.vue'

const props = defineProps({
  adminLinks: {
    type: Array,
    default: () => [], // [{name: String, link: String}]
  },
  languages: {
    type: Array, // [{name: String, value: String, isSelect: Boolean}]
    required: true,
  },
})

const model = defineModel()
const emits = defineEmits(['close', 'selectLang'])

const isKeepLoginStatus = ref(true) // TODO おそらくstate
const dialog = ref(false)

const close = () => {
  emits('close')
}
const onAdminScreenClicked = () => {
  dialog.value = true
}
</script>

<template>
  <v-navigation-drawer v-model="model" temporary touchless>
    <div class="drawerInner">
      <div class="drawerInner__header">
        <IconButton type="close" size="24" color="gray900_primary" @click="close"></IconButton>
        <div class="language">
          <SelectLanguage :languages @select-lang="val => emits('selectLang', val)" />
        </div>
      </div>
      <div class="drawerInner__body">
        <RouterLink to="/news">
          <DrawerMenuItem title="お知らせ" />
        </RouterLink>
        <RouterLink to="/callcenter">
          <DrawerMenuItem title="コールセンター" />
        </RouterLink>
        <a href="https://xn--y8jl1nm041aulav72g.jp/manual/manual.html" target="_blank">
          <DrawerMenuItem title="マニュアル" external />
        </a>
        <template v-if="adminLinks.length">
          <template v-if="adminLinks.length === 1">
            <a :href="adminLinks[0].link" target="_blank">
              <DrawerMenuItem title="管理画面" external />
            </a>
          </template>
          <template v-else>
            <DrawerMenuItem title="管理画面" external @click="onAdminScreenClicked" />
          </template>
        </template>
      </div>
      <div class="drawerInner__footer">
        <DrawerLoginSetting v-model="isKeepLoginStatus"></DrawerLoginSetting>
        <div class="links">
          <a class="links__link" href="https://390390.jp/terms/parent/" target="_blank">利用規約</a>
          <a class="links__link" href="https://www.manta.jp/privacy/" target="_blank">個人情報保護方針</a>
        </div>
      </div>
    </div>
  </v-navigation-drawer>

  <CommonDialog title="学校を選んでください" v-model="dialog">
    <div class="d-flex flex-column ga-4 pa-4">
      <a v-for="item in props.adminLinks" :key="item" :href="item.link" target="_blank">
        <ButtonContainer type="outlined" :label="item.name" class="w-100" />
      </a>
    </div>
  </CommonDialog>
</template>

<style lang="scss" scoped>
.drawerInner {
  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 8px 8px 16px;
    .language {
      width: 130px;
    }
  }
  &__body {
    width: 100%;
    .menuList {
      &__item {
        border-bottom: 1px solid $color-gray-300-disabled;
        .menuButton {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px;
        }
      }
    }
  }
  &__footer {
    width: 100%;
    position: absolute;
    bottom: 0;
    .links {
      padding: 16px 0;
      &__link {
        display: flex;
        align-items: center;
        height: 42px;
        padding: 0 16px;
        @include font-body-small;
        color: $color-gray-900-primary;
      }
    }
  }
}
</style>
