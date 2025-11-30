<script setup>
import IconButton from './IconButton.vue'

const model = defineModel()
const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  date: {
    type: String,
    required: true,
  },
  text: {
    type: String,
    required: true,
  },
  newsKey: {
    type: String,
    required: true,
  },
})
const close = () => {
  model.value = false
}
</script>

<template>
  <div class="notificationMessage">
    <template v-if="model">
      <RouterLink class="notificationMessage__link" :to="`/news?key=${props.newsKey}`" />
      <div class="notificationMessage__inner">
        <div class="notificationMessage__header">
          <span class="notificationMessage__title">{{ props.title }}</span>
          <IconButton type="close" icon-size="16" size="24" @click="close" />
        </div>
        <p class="notificationMessage__body">
          {{ props.date }}<br />
          {{ props.text }}
        </p>
      </div>
    </template>
  </div>
</template>

<style lang="scss" scoped>
.notificationMessage {
  position: fixed;
  padding: 0 16px;
  max-width: 704px;
  margin: 0 auto;
  left: 0;
  right: 0;
  bottom: 111px;
  &__link {
    position: absolute;
    inset: 0;
  }
  &__inner {
    display: grid;
    gap: 8px 0;
    padding: 16px;
    border-radius: 4px;
    background-color: $color-white;
    box-shadow: 0px 2px 4px 0px rgba(#000000, 0.29);
    box-shadow: 0px 0px 24px 0px rgba(#000000, 0.16);
  }
  &__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0 8px;
  }
  &__title {
    @include font-body-medium-2;
    color: $color-primary;
  }
  &__body {
    @include font-body-medium;
  }
}
</style>
