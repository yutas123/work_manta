<script setup>
import IconButton from './IconButton.vue'
import SakuraIcon from './SakuraIcon.vue'

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    default: 'home',
    validator(val) {
      return ['home', 'room'].includes(val)
    },
  },
})
</script>

<template>
  <div :class="props.type">
    <div :class="`${props.type}__inner`">
      <SakuraIcon :size="props.type === 'home' ? 22 : 18" />
      <span :class="`${props.type}__title`">{{ props.title }}</span>
      <IconButton v-if="props.type === 'room'" type="arrowRight" size="20" icon-size="20" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.home {
  padding: 4px;
  &__inner {
    display: flex;
    align-items: center;
    gap: 0 8px;
    padding: 9px 12px;
  }
  &__title {
    @include font-title-small-2;
    color: $color-primary;
  }
}
.room {
  padding: 4px;
  &__inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0 8px;
    padding: 3px 0;
  }
  &__title {
    margin-right: auto;
    @include font-body-medium-2;
    color: $color-primary;
  }
}
</style>
