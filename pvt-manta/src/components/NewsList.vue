<script setup>
import { ref } from 'vue'
import IconButton from './IconButton.vue'
import ButtonContainer from './ButtonContainer.vue'
import NewsLinkList from './NewsLinkList.vue'
import NewsStudent from './NewsStudent.vue'
import StarIcon from './StarIcon.vue'
import NewsLimit from './NewsLimit.vue'
import NewsDate from './NewsDate.vue'
const props = defineProps({
  itemKey: {
    type: String,
  },
  type: {
    type: Number,
  },
  name: {
    type: String,
  },
  title: {
    type: String,
  },
  body: {
    type: Object, // text,isLimit,file,
  },
  isCheck: {
    type: Boolean,
  },
  isOpen: {
    type: Boolean,
    default: null,
  },
  isLike: {
    type: Boolean,
  },
  isAnswer: {
    type: Boolean,
    default: null,
  },
  answerLimit: {
    type: String,
    default: null,
  },
  isExpire: {
    type: Boolean,
    default: false,
  },
  isDelete: {
    type: Boolean,
  },
  date: {
    type: String,
  },
  isShowName: {
    type: Boolean,
    default: false,
  }, //currentAccountから渡ってくる
})

const emits = defineEmits(['hidden', 'like'])

const starValue = ref(props.isLike)

const onHiddenClicked = () => {
  emits('hidden')
}
const onLikeClicked = () => {
  starValue.value = !starValue.value
  emits('like')
}
</script>

<template>
  <v-container
    :class="['position-relative', 'py-6', { 'bg-primary50': !props.isCheck || (!props.isAnswer && props.isExpire) }]"
  >
    <RouterLink class="link" :to="`/message/detail?key=${props.itemKey}`"></RouterLink>
    <div class="news__titleWrapper">
      <div class="news__titleArea">
        <NewsStudent v-if="props.isShowName" class="news__studentName" :name="props.name" />
        <span :class="['news__title', { 'news__title--checked': props.isCheck }]">
          {{ props.title }}
        </span>
      </div>
      <div class="news__closeIconWrapper">
        <IconButton
          class="news__closeIcon"
          :type="props.isDelete ? 'back' : 'close'"
          color="gray700_secondary"
          iconSize="16"
          size="32"
          @click="onHiddenClicked"
        />
      </div>
    </div>
    <div v-if="!props.isOpen" class="news__text">
      {{ props.body.text }}
    </div>
    <RouterLink :to="`/message/detail?key=${props.itemKey}`">
      <ButtonContainer
        v-if="props.type === 0 && props.isOpen && !props.isCheck"
        class="w-100 mb-4 mt-2"
        type="outlined"
        label="メッセージを確認する"
        prependIcon="mail"
      />
    </RouterLink>
    <div class="news__fileLink">
      <NewsLinkList :items="props.body.file" />
    </div>
    <div class="news__deteLabelWrapper">
      <NewsDate :date="props.date" />
      <StarIcon :size="32" :is-filled="starValue" @click="onLikeClicked" />
    </div>
    <div v-if="props.type !== 0">
      <v-divider class="my-4" color="gray300_disabled" opacity="1" />
      <div class="news__questionnaireArea">
        <NewsLimit :date="props.body.isLimit" :isAnswer="props.isAnswer" :isExpire="props.isExpire" />
        <RouterLink :to="`/message/detail?key=${props.itemKey}`">
          <ButtonContainer
            :type="props.isAnswer || !isExpire ? 'text' : 'outlined'"
            size="small"
            :label="!isExpire ? '内容を確認する' : props.isAnswer ? '回答を確認する' : '回答する'"
            appendIcon="arrowRight"
          />
        </RouterLink>
      </div>
    </div>
  </v-container>
  <v-divider color="gray300_disabled" opacity="1" />
</template>

<style lang="scss" scoped>
.link {
  position: absolute;
  inset: 0;
}
.news {
  &__studentName,
  &__fileLink {
    margin-bottom: 16px;
  }
  &__titleWrapper {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 8px;
    height: fit-content;
  }
  &__title {
    @include font-title-small-2;
    color: $color-primary;
    border-left: 4px solid $color-primary;
    padding-left: 8px;
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    &--checked {
      @include font-title-small;
      color: $color-gray-700-secondary;
      border-left: 4px solid $color-gray-500-placeholder;
    }
  }
  &__closeIconWrapper {
    height: 16px;
    padding-right: 2px;
  }
  &__closeIcon {
    display: flex;
    right: -8px;
    top: -8px;
  }
  &__text {
    margin-bottom: 8px;
    @include font-label-large;
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
  }
  &__deteLabelWrapper {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: -6px;
    margin-right: -6px;
    height: 20px;
  }
  &__questionnaireArea {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}
</style>
