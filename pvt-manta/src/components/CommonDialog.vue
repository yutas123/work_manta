<script setup>
import IconButton from './IconButton.vue'

const props = defineProps({
  title: {
    type: String,
    default: '',
  },
})

const model = defineModel(false)

const onCloseClicked = () => {
  model.value = false
}
</script>

<template>
  <v-dialog v-model="model" max-width="320">
    <v-sheet width="auto">
      <div class="common-dialog">
        <div class="common-dialog__title" v-if="props.title">
          {{ props.title }}
        </div>
        <IconButton type="close" size="24" @click="onCloseClicked" class="common-dialog__close" />
        <div class="common-dialog__body">
          <slot></slot>
        </div>
      </div>
    </v-sheet>
  </v-dialog>
</template>

<style lang="scss" scoped>
.common-dialog {
  position: relative;
  .common-dialog__title {
    padding: 16px 48px 16px 16px;
    @include font-title-small-2;
  }
  .common-dialog__close {
    position: absolute;
    top: 16px;
    right: 16px;
  }
}
</style>

<style lang="scss">
.v-overlay__scrim {
  background-color: rgba(0, 0, 0, 0.6) !important;
}
</style>