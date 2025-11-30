<script setup>
import IconContainer from './IconContainer.vue'

const props = defineProps({
  active: {
    type: Boolean,
    default: false,
  },
  type: {
    type: String,
    required: true,
    validator(val) {
      return ['home', 'healthCheck', 'contact', 'room'].includes(val)
    },
  },
  label: {
    type: String,
    required: true,
  },
  badge: {
    type: Boolean,
    default: false,
  },
})

const emits = defineEmits(['menuClick'])

const iconMap = {
  home: 'navHome',
  healthCheck: 'navLife',
  contact: 'navContact',
  room: 'navRoom',
}

const onTap = () => {
  emits('menuClick', props.type)
}
</script>

<template>
  <button class="navigationMenu" :class="{ active: props.active }" @click="onTap">
    <IconContainer :type="iconMap[props.type]" size="24" :color="active ? 'primary' : 'gray500_placeholder'" />
    <v-badge color="secondary" dot floating :model-value="badge">
      <span class="navigationMenu__label">{{ props.label }}</span>
    </v-badge>
  </button>
</template>

<style lang="scss" scoped>
.navigationMenu {
  display: grid;
  justify-items: center;
  width: 94px;
  height: 41px;
  &__label {
    @include font-label-large-2;
    color: $color-gray-500-placeholder;
  }
}
.active {
  .navigationMenu__label {
    color: $color-primary;
  }
}
</style>
