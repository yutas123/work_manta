<script setup>
import IconContainer from './IconContainer.vue'
import LabelCheck from './LabelCheck.vue'
import CheckCardItem from './CheckCardItem.vue'
import { format } from 'date-fns'
import { replaceDateDelimiter } from '@/utils/dateUtil'

const props = defineProps({
  status: {
    type: String,
    default: 'active',
    validator(val) {
      return ['active', 'expired', 'confirmed', 'inactive'].includes(val)
    },
  },
  title: {
    type: String,
    required: false,
  },
  questions: {
    type: Array,
    default: () => [],
  },
  reply: {
    type: String,
    required: false,
  },
  enterDate: {
    type: String,
    required: false,
  },
})

const emits = defineEmits(['edit', 'delete'])
const onEdit = () => {
  emits('edit')
}
const onDelete = () => {
  emits('delete')
}
</script>

<template>
  <div class="checkCard">
    <div class="checkCard__header">
      <template v-if="props.status === 'active'">
        <button class="checkCard__button checkCard__button--delete" @click="onDelete">
          <IconContainer type="trash" color="attention" />
          <span>削除</span>
        </button>
        <button class="checkCard__button checkCard__button--edit" @click="onEdit">
          <IconContainer type="pen" />
          <span>編集</span>
        </button>
      </template>
      <template v-else-if="props.status === 'expired'">
        <span class="checkCard__expired">回答期限切れ</span>
      </template>
      <template v-else-if="props.status === 'confirmed'">
        <LabelCheck type="confirmed" />
      </template>
    </div>
    <div class="checkCard__detail">
      <span class="checkCard__title" v-if="props.title">{{ props.title }}</span>
      <ul class="checkCard__questionList">
        <template v-for="question in questions" :key="question">
          <li class="checkCard__questionItem">
            <CheckCardItem :title="question.title" :answer="question.answers" />
          </li>
        </template>
        <li class="checkCard__questionItem" v-if="props.enterDate">
          <CheckCardItem title="登録日時" :answer="format(replaceDateDelimiter(props.enterDate), 'yyyy/M/d HH:mm')" />
        </li>
      </ul>
    </div>
    <div class="checkCard__reply" v-if="props.reply">
      <div class="checkCard__replyHead">
        <IconContainer type="res" color="success" size="16" />
        <span>先生からの返信</span>
      </div>
      <div class="checkCard__replyText">
        {{ props.reply }}
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.checkCard {
  display: grid;
  gap: 16px 0;
  padding: 16px 16px 24px;
  border-radius: 8px;
  border: 1px solid $color-gray-300-disabled;
  .checkCard__header {
    display: flex;
    justify-content: flex-end;
    gap: 0 12px;
    .checkCard__button {
      display: flex;
      align-items: center;
      gap: 0 4px;
      height: 32px;
      @include font-label-large-2;
      line-height: 1;
      &--delete {
        color: $color-attention;
      }
      &--edit {
        color: $color-primary;
      }
    }
    .checkCard__expired {
      @include font-label-small-2;
      color: $color-attention;
    }
  }
  .checkCard__detail {
    display: grid;
    gap: 24px 0;
    .checkCard__title {
      @include font-title-small-2;
    }
    .checkCard__questionList {
      display: grid;
      gap: 16px 0;
      list-style: none;
    }
  }
  .checkCard__reply {
    display: grid;
    gap: 8px 0;
    padding-top: 16px;
    border-top: 1px solid $color-gray-300-disabled;
    .checkCard__replyHead {
      display: flex;
      align-items: center;
      gap: 0 2px;
      @include font-label-small-2;
      color: $color-success;
    }
    .checkCard__replyText {
      @include font-body-small;
    }
  }
}
</style>
