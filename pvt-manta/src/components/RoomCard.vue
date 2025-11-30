<script setup>
import ColorIcon from './ColorIcon.vue'
import IconButton from './IconButton.vue'

const props = defineProps({
  isThread: {
    type: Boolean,
    default: false,
  },
  isMe: {
    type: Boolean,
    default: false,
  },
  userName: {
    type: String,
    required: true,
  },
  userColor: {
    type: String,
    required: true,
  },
  text: {
    type: String,
    required: true,
  },
  date: {
    type: String,
    required: true,
  },
  hasComment: {
    type: Boolean,
    default: false,
  },
})

const emits = defineEmits(['delete', 'edit'])
const buttonClick = () => {
  if (props.isThread) {
    emits('edit')
  } else {
    emits('delete')
  }
}
</script>

<template>
  <div class="roomCard" :class="{ 'roomCard--thread': props.isThread, 'roomCard--hasComment': props.hasComment }">
    <div class="roomCard__header">
      <ColorIcon :color="props.userColor" size="24" class="my-auto" />
      <span class="roomCard__name">{{ props.userName }}</span>
      <template v-if="props.isMe">
        <IconButton :type="props.isThread ? 'pen' : 'trash'" size="24" @click="buttonClick" />
      </template>
    </div>
    <div class="roomCard__body">
      <p class="roomCard__text">{{ props.text }}</p>
      <div class="roomCard__date">{{ props.date }}</div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.roomCard {
  display: grid;
  padding: 8px 0;
  gap: 8px 0;
  &--thread {
    padding-bottom: 24px;
    .roomCard__text {
      @include font-body-medium-2;
    }
  }
  &--hasComment {
    border-bottom: 1px solid $color-gray-300-disabled;
  }
  &__header {
    height: 32px;
    display: flex;
    justify-content: space-between;
    gap: 0 8px;
  }
  &__icon {
    display: inline-block;
    flex: 0 0 24px;
    width: 24px;
    height: 24px;
    border-radius: 100%;
  }
  &__name {
    margin: auto auto auto 0;
    @include font-body-medium;
    line-height: 1;
    color: $color-gray-900-primary;
  }
  &__body {
    display: grid;
    padding-left: 32px;
    gap: 8px 0;
  }
  &__text {
    @include font-body-medium;
    color: $color-gray-900-primary;
  }
  &__date {
    @include font-label-small;
    color: $color-gray-700-secondary;
  }
}
</style>
