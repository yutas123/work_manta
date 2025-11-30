<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import ApplicationIcon from './ApplicationIcon.vue'
import IconButton from './IconButton.vue'
import SelectLanguage from './SelectLanguage.vue'

const props = defineProps({
  type: {
    type: String,
    default: 'default',
    validator(val) {
      return ['default', 'login', 'room', 'back', 'contact'].includes(val)
    },
  },
  languages: {
    type: Array, // [{name: String, value: String, isSelect: Boolean}]
    required: true,
  },
  title: {
    type: String,
    required: false,
    default: '',
  },
})

const emits = defineEmits(['drawer', 'selectLang'])

const router = useRouter()
const selectedLanguage = ref('日本語')

const onMenuPressed = () => {
  emits('drawer')
}
const onBackPressed = () => {
  router.back()
}
const onMyPagePressed = () => {
  router.push({ path: '/mypage' })
}
const onRoomPressed = () => {}
</script>

<template>
  <v-app-bar elevation="0" color="primary" height="56" class="px-4" :class="{ 'pl-2': props.type === 'login' }">
    <template v-slot:prepend>
      <template v-if="props.type === 'default'">
        <IconButton type="menu" color="white" size="24" icon-size="24" @click="onMenuPressed" />
      </template>
      <template v-else-if="props.type === 'login'">
        <ApplicationIcon size="56" class="w-100"></ApplicationIcon>
      </template>
      <template v-else>
        <IconButton type="arrowLeft" color="white" size="24" icon-size="24" @click="onBackPressed" />
      </template>
    </template>

    <template v-if="props.type !== 'login'">
      <span :class="['text-center', { headerTypeBack: props.type === 'back' }]">
        <span class="title">{{ props.title }}</span>
      </span>
    </template>

    <template v-slot:append>
      <template v-if="props.type === 'default'">
        <IconButton type="person" color="white" size="24" icon-size="24" @click="onMyPagePressed" />
      </template>
      <template v-else-if="props.type === 'login'">
        <div class="language">
          <SelectLanguage
            v-model="selectedLanguage"
            :languages="props.languages"
            @select-lang="val => emits('selectLang', val)"
          />
        </div>
      </template>
      <template v-else-if="props.type === 'room'">
        <IconButton type="navRoom" color="white" size="24" icon-size="24" @click="onRoomPressed" />
      </template>
    </template>
  </v-app-bar>
</template>

<style lang="scss" scoped>
.title {
  @include font-body-medium-2;
}
.language {
  width: 130px;
  height: 40px;
  border-radius: 4px;
}
.headerTypeBack {
  margin-left: -24px;
}
</style>
