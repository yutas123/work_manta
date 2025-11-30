<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePageDataStore } from '@/store'

import PageInner from '@/components/PageInner.vue'
import FloatingActionButton from '@/components/FloatingActionButton.vue'
import ButtonContainer from '@/components/ButtonContainer.vue'
import CommonDialog from '@/components/CommonDialog.vue'
import SnackBar from '@/components/SnackBar.vue'
import IconContainer from '@/components/IconContainer.vue'
import RoomThreadItem from '@/components/RoomThreadItem.vue'
import RoomHeader from '@/components/RoomHeader.vue'
import RoomSearch from '@/components/RoomSearch.vue'

// ダミーJSON
import roomDetail from '@/assets/json/roomDetail.json'
import roomMember from '@/assets/json/roomMember.json'
import roomTerms from '@/assets/json/roomTerms.json'

const route = useRoute()
const router = useRouter()

const searchWord = ref()
const commentValue = ref()
const deleteDialog = ref(false)
const deletedThreadSnackbar = ref(false)
const deletedCommentSnackbar = ref(false)

const onClickDelete = () => {
  deleteDialog.value = false
  deletedCommentSnackbar.value = true
}
const editThread = key => {
  router.push({ path: '/room/thread', query: { threadKey: key, roomKey: route.query.key } })
}
const postComment = inputValue => {
  //コメント投稿処理
  commentValue.value = inputValue
}

onMounted(() => {
  if (route.query.isDeleteThread) {
    deletedThreadSnackbar.value = true
    router.replace({ path: '/room/detail', query: { key: route.query.key } })
  }
  usePageDataStore().update({
    pageTitle: 'ルーム',
    headerType: 'default',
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
  <RoomSearch v-if="roomDetail.setting.isThreads" v-model="searchWord" />
  <div class="bg-primary50">
    <PageInner>
      <RouterLink :to="{ path: '/room/new-thread', query: { key: route.query.key } }">
        <FloatingActionButton
          v-if="roomDetail.setting.isPost && roomDetail.threads.length !== 0"
          type="add"
          class="floatingActionButton"
        />
      </RouterLink>

      <div class="threads" v-if="roomDetail.setting.isThreads">
        <div class="threads__inner" v-for="item in roomDetail.threads" :key="item">
          <RoomThreadItem :item="item" @edit="editThread(item.key)" @delete="deleteDialog = true" @post="postComment" />
        </div>
        <CommonDialog v-model="deleteDialog" title="削除確認">
          <div class="px-4 pt-2 pb-6">このコメントを削除しますか？</div>
          <div class="pa-4 d-flex ga-4">
            <ButtonContainer type="outlined" label="キャンセル" class="flex-1-1-100" @click="deleteDialog = false" />
            <ButtonContainer
              type="outlined"
              label="削除"
              class="flex-1-1-100"
              color="attention"
              @click="onClickDelete"
            />
          </div>
        </CommonDialog>
        <SnackBar v-model="deletedThreadSnackbar" text="投稿とコメントは削除されました" :hasFABPage="true" />
        <SnackBar v-model="deletedCommentSnackbar" text="このコメントは削除されました" :hasFABPage="true" />
      </div>

      <div class="empty" v-else>
        <div class="empty__text">まだ投稿がありません<br />初めての投稿をしましょう</div>
        <RouterLink :to="{ path: '/room/new-thread', query: { key: route.query.key } }">
          <ButtonContainer label="新規投稿" type="outlined" prependIcon="add" />
        </RouterLink>
      </div>

      <div v-if="roomDetail.searchKeywords.length === 0" class="noResult">
        <IconContainer type="search" color="gray500_placeholder" size="56" />
        <div class="noResult__text">該当する検索結果が<br />見つかりませんでした</div>
        <div class="noResult__text noResult__text--sub">検索ワードを変更してください</div>
      </div>
    </PageInner>
  </div>
</template>

<style lang="scss" scoped>
.floatingActionButton {
  position: fixed;
  z-index: 1000;
  right: 24px;
  bottom: 111px;
}
.threads {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 8px 16px;
  min-height: calc(100vh - 149px);
  &__inner {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 16px 16px 20px;
    border: solid 1px $color-gray-300-disabled;
    border-radius: 4px;
    background-color: $color-white;
  }
}
.empty {
  position: fixed;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 32px;
  background-color: $color-primary-50;
  &__text {
    @include font-title-large; //fontsize,height違い
    color: $color-primary;
    text-align: center;
  }
}

.noResult {
  position: fixed;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 24px;
  background-color: $color-primary-50;
  &__text {
    @include font-title-large-2; //fontsize,height違い
    color: $color-gray-900-primary;
    text-align: center;
    &--sub {
      @include font-body-small;
    }
  }
}
</style>
