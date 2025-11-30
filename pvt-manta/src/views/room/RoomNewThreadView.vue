<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { usePageDataStore } from '@/store'

import PageInner from '@/components/PageInner.vue'
import ColorIcon from '@/components/ColorIcon.vue'
import RoomHeader from '@/components/RoomHeader.vue'

// ダミーJSON
import roomDetail from '@/assets/json/roomDetail.json'
import roomMember from '@/assets/json/roomMember.json'
import roomTerms from '@/assets/json/roomTerms.json'
import roomThread from '@/assets/json/roomThread.json'
import TextBox from '@/components/TextBox.vue'

const router = useRouter()
const route = useRoute()

const newThreadBodyValue = ref()
const isCommentValue = ref()

const onClickPost = () => {
  //投稿処理
  router.push({ path: '/room/detail', query: { key: route.query.key } })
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
      <div class="threadView__wrapper">
        <div class="threadView">
          <div class="threadView__nameArea">
            <ColorIcon :color="roomThread.color" size="24" />
            <span>{{ roomThread.name }}</span>
          </div>
          <TextBox
            label="新規投稿"
            appendInnerIcon="navContact"
            helper-text=""
            :rows="1"
            @click-icon="onClickPost"
            v-model="newThreadBodyValue"
            class="mb-4"
          />
          <div class="threadView__checkArea">
            <span>この投稿へのコメントを許可</span>
            <v-checkbox color="primary" v-model="isCommentValue" hideDetails density="compact" />
          </div>
        </div>
      </div>
    </PageInner>
  </div>
</template>

<style lang="scss" scoped>
.threadView {
  padding: 24px 16px;
  margin-bottom: 8px;
  border: solid 1px $color-gray-300-disabled;
  border-radius: 4px;
  background-color: $color-white;
  &__wrapper {
    padding: 8px 16px;
  }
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
    display: flex;
    align-items: center;
    justify-content: end;
    gap: 4px;
    padding: 4px;
    @include font-body-medium-2;
    color: $color-primary;
  }
}
</style>
