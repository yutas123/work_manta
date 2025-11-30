<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { usePageDataStore } from '@/store'

import PageInner from '@/components/PageInner.vue'
import TextBox from '@/components/TextBox.vue'
import ColorIcon from '@/components/ColorIcon.vue'
import ButtonContainer from '@/components/ButtonContainer.vue'
import RoomHeader from '@/components/RoomHeader.vue'

// ダミーJSON
import roomDetail from '@/assets/json/roomDetail.json'
import roomMember from '@/assets/json/roomMember.json'
import roomTerms from '@/assets/json/roomTerms.json'
import roomThreadEdit from '@/assets/json/roomThreadEdit.json'

const router = useRouter()
const route = useRoute()

const bodyValue = ref(roomThreadEdit.body)
const isCommentValue = ref(roomThreadEdit.isComment)

const onClickRegister = () => {
  router.push({ path: '/room/detail', query: { key: route.query.roomKey } })
}
const onClickDelete = () => {
  router.push({ path: '/room/detail', query: { key: route.query.roomKey, isDeleteThread: true } })
}

onMounted(() => {
  usePageDataStore().update({
    isShowHeader: false,
  })
})
</script>

<template>
  <RoomHeader
    :account="roomDetail.setting.account"
    :name="roomDetail.setting.name"
    :room-members="roomMember.member"
    :terms="roomTerms.terms"
  />
  <div class="bg-primary50 h-100">
    <PageInner>
      <div class="threadViewWrapper">
        <div class="threadView">
          <div class="threadView__nameArea">
            <ColorIcon :color="roomThreadEdit.color" size="24" />
            <span>{{ roomThreadEdit.name }}</span>
          </div>
          <TextBox label="投稿内容" helper-text="" :rows="3" v-model="bodyValue" class="mb-4" />
          <div class="threadView__checkArea">
            <span>この投稿へのコメントを許可</span>
            <v-checkbox color="primary" v-model="isCommentValue" hideDetails density="compact" />
          </div>
        </div>
        <div class="threadView__deleteArea">
          <ButtonContainer
            class="pa-0"
            label="この投稿とコメントを削除"
            type="text"
            prependIcon="trash"
            @click="onClickDelete"
          />
        </div>
        <div class="threadView__buttonArea">
          <ButtonContainer type="outlined" label="キャンセル" class="threadView__button" @click="$router.back()" />
          <ButtonContainer label="登録" class="threadView__button" @click="onClickRegister" />
        </div>
      </div>
    </PageInner>
  </div>
</template>

<style lang="scss" scoped>
.floatingActionButton {
  position: fixed;
  right: 24px;
  bottom: 111px;
}
.threadViewWrapper {
  padding: 8px 16px;
}
.threadView {
  padding: 24px 16px;
  margin-bottom: 8px;
  border: solid 1px $color-gray-300-disabled;
  border-radius: 4px;
  background-color: $color-white;
  &__nameArea {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 16px;
  }
  &__checkArea {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 24px;
    @include font-label-large; //lineheight違い
    color: $color-gray-900-primary;
  }
  &__deleteArea {
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: end;
    gap: 4px;
    padding: 4px;
    @include font-body-medium-2;
    color: $color-primary;
  }
  &__buttonArea {
    display: flex;
    align-items: center;
    flex: 1;
    gap: 16px;
    max-width: 704px;
    margin: 8px auto;
    padding-top: 40px;
  }
  &__button {
    flex: 1;
  }
}
</style>
