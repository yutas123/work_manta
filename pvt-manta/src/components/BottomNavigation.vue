<script setup>
import { computed } from 'vue'
import BottomNavigationButton from './BottomNavigationButton.vue'

const props = defineProps({
  home: {
    type: Object,
    default: () => ({
      isUse: true,
      isCheck: false,
    }),
  },
  healthCheck: {
    type: Object,
    default: () => ({
      isUse: true,
      isCheck: false,
    }),
  },
  contact: {
    type: Object,
    default: () => ({
      isUse: true,
      isCheck: false,
    }),
  },
  room: {
    type: Object,
    default: () => ({
      isUse: true,
      isCheck: false,
    }),
  },
  path: {
    type: String,
    required: true,
  },
})

const currentTab = computed(() => {
  const path = props.path
  let tab = ''
  if (path.includes('/message')) {
    tab = 'home'
  } else if (path.includes('/health')) {
    tab = 'healthCheck'
  } else if (path.includes('/school')) {
    tab = 'contact'
  } else if (path.includes('/room')) {
    tab = 'room'
  }
  return tab
})
</script>

<template>
  <v-bottom-navigation height="93">
    <div class="bottomNavigation">
      <div class="bottomNavigation__inner">
        <RouterLink to="/message">
          <BottomNavigationButton
            v-if="props.home.isUse"
            :active="currentTab === 'home'"
            type="home"
            label="ホーム"
            :badge="props.home.isCheck"
          />
        </RouterLink>
        <RouterLink to="/health">
          <BottomNavigationButton
            v-if="props.healthCheck.isUse"
            :active="currentTab === 'healthCheck'"
            type="healthCheck"
            label="健康チェック"
            :badge="props.healthCheck.isCheck"
          />
        </RouterLink>
        <RouterLink to="/school">
          <BottomNavigationButton
            v-if="props.contact.isUse"
            :active="currentTab === 'contact'"
            type="contact"
            label="学校へ連絡"
            :badge="props.contact.isCheck"
          />
        </RouterLink>
        <RouterLink to="/room">
          <BottomNavigationButton
            v-if="props.room.isUse"
            :active="currentTab === 'room'"
            type="room"
            label="ルーム"
            :badge="props.room.isCheck"
          />
        </RouterLink>
      </div>
    </div>
  </v-bottom-navigation>
</template>

<style lang="scss" scoped>
.bottomNavigation {
  position: fixed;
  bottom: 0;
  width: 100%;
  height: 93px;
  box-shadow: 0px -1px 4px 0px rgba(0, 0, 0, 0.16);
  background-color: $color-white;
  &__inner {
    display: flex;
    justify-content: center;
    padding-top: 12px;
  }
}
</style>
