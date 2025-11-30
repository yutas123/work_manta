<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

import IconButton from './IconButton.vue'
import BottomSheet from './BottomSheet.vue'
import IconContainer from './IconContainer.vue'
import ButtonContainer from './ButtonContainer.vue'
import CommonDialog from './CommonDialog.vue'

const props = defineProps({
  account: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  roomMembers: {
    type: Array,
    required: true,
  },
  terms: {
    type: String,
    required: true,
  },
})

const router = useRouter()
const bottomSheet = ref(false)
const dialog = ref(false)

const onBackPressed = () => {
  router.back()
}
const onRoomPressed = () => {
  bottomSheet.value = true
}
const onTermClicked = () => {
  dialog.value = true
}
</script>

<template>
  <v-app-bar elevation="0" color="primary" height="78" class="px-4">
    <div class="titleArea">
      <span class="titleArea__account">{{ props.account }}</span>
      <div class="d-flex align-center justify-space-between w-100">
        <IconButton type="arrowLeft" color="white" size="24" icon-size="24" @click="onBackPressed" />
        <span class="titleArea__name">{{ props.name }}</span>
        <IconButton type="navRoom" color="white" size="24" icon-size="24" @click="onRoomPressed" />
      </div>
    </div>
  </v-app-bar>

  <BottomSheet v-model="bottomSheet">
    <div class="bottomSheet">
      <div class="bottomSheet__header">
        <IconContainer type="navRoom" color="gray900_primary" size="22" />
        <span>ルームメンバー</span>
      </div>
      <div class="bottomSheet__member" v-for="member in props.roomMembers" :key="member">{{ member }}</div>
      <div class="bottomSheet__border"></div>
      <ButtonContainer type="text" label="このルームの利用規約" class="pa-0" @click="onTermClicked" />
    </div>
  </BottomSheet>

  <CommonDialog v-model="dialog" title="ルーム 利用規約">
    <div class="dialog__textWrapper">
      <div class="dialog__text">{{ props.terms }}</div>
    </div>
  </CommonDialog>
</template>

<style lang="scss" scoped>
.titleArea {
  display: grid;
  place-items: center;
  width: 100%;
  &__account {
    @include font-body-medium;
    color: $color-gray-300-disabled;
  }
  &__name {
    @include font-title-large-2;
    color: $color-white;
  }
}
.bottomSheet {
  padding: 0 16px;
  &__header {
    height: 48px;
    display: flex;
    align-items: center;
    gap: 8px;
    @include font-label-large-2;
    color: $color-gray-900-primary;
  }
  &__member {
    height: 48px;
    display: flex;
    align-items: center;
  }
  &__border {
    border-top: 1px solid $color-gray-300-disabled;
    margin: 8px 0;
  }
}
.dialog {
  &__textWrapper {
    height: 472px;
    margin: 8px 16px 16px;
  }
  &__text {
    height: 100%;
    overflow-y: scroll;
    @include font-body-medium;
    border: 1px solid $color-gray-500-placeholder;
    border-radius: 4px;
    padding: 16px 12px;
    white-space: pre-line;
  }
}
</style>
