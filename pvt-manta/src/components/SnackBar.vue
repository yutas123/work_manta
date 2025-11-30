<script setup>
import IconButton from './IconButton.vue'

const model = defineModel()
const props = defineProps({
  text: {
    type: String,
    required: true,
  },
  hasFABPage: {
    type: Boolean,
    default: false,
  },
})
const close = () => {
  model.value = false
}
</script>
<template>
  <v-snackbar color="success_bg" v-model="model" :class="{ 'custom-snackbar': props.hasFABPage }">
    <div class="snackbarInner">
      <div class="snackbarInner__message">{{ props.text }}</div>
      <IconButton type="close" color="success" icon-size="16" size="16" @click="close" />
    </div>
  </v-snackbar>
</template>
<style lang="scss" scoped>
.snackbarInner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0 8px;
  &__message {
    @include font-body-small-2;
    color: $color-success;
  }
}
.custom-snackbar {
  @include sp {
    bottom: 83px !important;
  }
}
</style>
