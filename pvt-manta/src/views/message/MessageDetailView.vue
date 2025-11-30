<script setup>
import PageInner from '@/components/PageInner.vue'
import StarIcon from '@/components/StarIcon.vue'
import ButtonContainer from '@/components/ButtonContainer.vue'

import { format } from 'date-fns'
import ja from 'date-fns/locale/ja'
import { onMounted, ref } from 'vue'
import { usePageDataStore } from '@/store'
import { replaceDateDelimiter } from '@/utils/dateUtil'

// ダミーデータ
import messageDetail from '@/assets/json/messageDetail.json'

const isLike = ref(messageDetail.isLike)

const onCopyClicked = () => {
  if (!navigator.clipboard) {
    return
  }
  navigator.clipboard.writeText(messageDetail.body)
}

const onLikeClicked = () => {
  isLike.value = !isLike.value
}

onMounted(() => {
  usePageDataStore().update({
    headerType: 'back',
  })
})
</script>

<template>
  <PageInner>
    <div class="message-detail">
      <div class="message-detail__head">
        <span class="message-detail__date">
          {{ format(replaceDateDelimiter(messageDetail.date), 'yyyy/M/d(eee) HH:mm', { locale: ja }) }}
        </span>
        <span class="message-detail__title">{{ messageDetail.title }}</span>
        <span class="message-detail__favorite">
          <StarIcon :is-filled="isLike" @click="onLikeClicked" />
        </span>

        <div class="message-detail__status" v-if="!messageDetail.type">
          <template v-if="messageDetail.que.isDone">
            <span class="message-detail__answer-status">未回答</span>
          </template>
          <template v-else>
            <span class="message-detail__answer-status message-detail__answer-status--done">回答済</span>
          </template>
          <span class="message-detail__expired" v-if="!messageDetail.que.isLimit">回答期限切れ</span>
        </div>
      </div>

      <div class="message-detail__body">
        <div class="message-detail__text">{{ messageDetail.body }}</div>
        <span class="message-detail__copy-button">
          <ButtonContainer
            type="text"
            size="small"
            prepend-icon="copy"
            label="本文をコピー"
            @click="onCopyClicked"
            class="px-0"
          />
          <span class="message-detail__annotation">
            ※ボタンが動作しない場合はテキストを長押しでコピーを実施してください
          </span>
        </span>
      </div>

      <ul class="message-detail__files" v-if="messageDetail.file.length">
        <li class="message-detail__file-link" v-for="file in messageDetail.file" :key="file">
          <template v-if="messageDetail.isFile">
            <a :href="file.url" target="_blank">
              <ButtonContainer type="outlined" size="small" :label="file.name" append-icon="openInNew" />
            </a>
          </template>
          <template v-else>
            <ButtonContainer size="small" :label="file.name" append-icon="openInNew" is-disabled />
            <span class="message-detail__file-description">このファイルは公開期限が過ぎたため削除されました。</span>
          </template>
        </li>
      </ul>

      <div class="message-detail__button-area" v-if="!messageDetail.type">
        <div :class="['message-detail__limit-date', { expired: !messageDetail.que.isLimit }]">
          回答期限：<span>{{ format(replaceDateDelimiter(messageDetail.que.limitDate), 'yyyy/M/d hh:mm') }}</span>
        </div>
        <RouterLink class="w-100" :to="`/message/form/?key=${messageDetail.key}`">
          <ButtonContainer
            class="w-100"
            type="outlined"
            label="確認する"
            v-if="!messageDetail.que.isDone || !messageDetail.que.isLimit"
          />
          <ButtonContainer class="w-100" label="回答する" v-else />
        </RouterLink>
      </div>
    </div>
  </PageInner>
</template>

<style lang="scss" scoped>
.message-detail {
  display: grid;
  gap: 40px 0;
  padding: 24px 16px;
  .message-detail__head {
    display: grid;
    gap: 8px 0;
    position: relative;
    .message-detail__date {
      @include font-label-large;
      color: $color-gray-700-secondary;
    }
    .message-detail__title {
      @include font-title-small-2;
      color: $color-gray-900-primary;
    }
    .message-detail__favorite {
      position: absolute;
      right: 0;
      top: 0;
    }
    .message-detail__status {
      display: flex;
      gap: 0 8px;
      align-items: center;
      .message-detail__answer-status {
        display: inline-block;
        padding: 1px 8px;
        border-radius: 100px;
        @include font-label-small-2;
        color: $color-white;
        background-color: $color-primary;
        &--done {
          background-color: $color-gray-500-placeholder;
        }
      }
      .message-detail__expired {
        @include font-body-small-2;
        color: $color-gray-500-placeholder;
      }
    }
  }
  .message-detail__body {
    position: relative;
    .message-detail__text {
      padding-bottom: 8px;
      @include font-body-medium;
      color: $color-gray-900-primary;
      white-space: pre-wrap;
    }
    .message-detail__copy-button {
      display: flex;
      flex-direction: column;
      align-items: start;
      .message-detail__annotation {
        @include font-label-small;
        color: $color-gray-900-primary;
      }
    }
  }
  .message-detail__files {
    display: grid;
    gap: 12px 0;
    list-style: none;
    .message-detail__file-description {
      display: block;
      margin-top: 8px;
      @include font-label-small;
      color: $color-gray-900-primary;
    }
  }
  .message-detail__button-area {
    display: grid;
    gap: 16px 0;
    place-items: center;
    .message-detail__limit-date {
      @include font-body-small;
      color: $color-primary;
      & > span {
        font-weight: $font-weight-bold;
      }
    }
    .expired {
      color: $color-gray-700-secondary;
      & > span {
        font-weight: $font-weight-regular;
      }
    }
  }
}
</style>
