<script setup>
import ButtonContainer from './ButtonContainer.vue'
import ColorIcon from './ColorIcon.vue'
import IconButton from './IconButton.vue'
import StudentLabel from './StudentLabel.vue'

const props = defineProps({
  userColor: {
    type: String,
  },
  userName: {
    type: String,
    required: true,
  },
  nickName: {
    type: String,
    default: null,
  },
  school: {
    type: String,
    required: true,
  },
  count: {
    type: Number,
    default: 0,
  },
  hasBadge: {
    type: Boolean,
    default: false,
  },
  showSettingButton: {
    type: Boolean,
    default: false,
  },
  isAll: {
    type: Boolean,
    default: false,
  },
})

const emits = defineEmits(['arrow', 'settings'])

const onArrow = () => {
  emits('arrow')
}
const onSettings = () => {
  emits('settings')
}
</script>

<template>
  <div class="studentNav">
    <div class="studentNav__inner">
      <ColorIcon :color="props.userColor" has-logo v-if="!props.isAll" />
      <div class="studentNav__userInfo">
        <span class="studentNav__school" v-if="!props.isAll">{{ props.school }}</span>
        <div class="studentNav__userName">
          <span>{{ props.isAll ? '全員' : (props.nickName ?? props.userName) }}</span>
          <StudentLabel :count="props.count" />
        </div>
      </div>
      <v-badge :model-value="props.hasBadge" color="secondary" dot floating>
        <IconButton type="arrowBottom" size="24" @click="onArrow" />
      </v-badge>
      <div class="studentNav__buttonWrap" v-if="props.showSettingButton">
        <ButtonContainer label="表示設定" type="outlined" size="small" class="w-100" @click="onSettings" />
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.studentNav {
  width: 100%;
  box-shadow: 0px 1px 2px 0px #00000029;
  background-color: $color-white;
  &__inner {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    box-sizing: border-box;
    margin: 0 auto;
    padding: 16px;
    @include sp {
      width: 100%;
    }
    @include tb {
      width: 704px;
    }
  }
  .studentNav__userInfo {
    margin-right: auto;
    .studentNav__school {
      display: inline-block;
      margin-bottom: 4px;
      @include font-label-large;
      color: $color-gray-700-secondary;
    }
    .studentNav__userName {
      display: flex;
      align-items: center;
      gap: 4px;
      @include font-title-large-2;
      line-height: 21px;
      color: $color-primary;
    }
  }
  .studentNav__buttonWrap {
    width: 100%;
  }
}
</style>
