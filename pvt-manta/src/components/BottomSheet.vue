<script setup>
import IconButton from './IconButton.vue'

const model = defineModel()
const close = () => {
  model.value = false
}
</script>

<template>
  <!-- TODO: 最大幅 -->
  <v-bottom-sheet width="100%" max-width="704" scrollable v-model="model">
    <div class="text-right pa-4" @click="close">
      <IconButton type="close" color="white" size="24" icon-size="24" />
    </div>
    <v-card class="bottomSheetInner">
      <div>
        <slot></slot>
      </div>
    </v-card>
  </v-bottom-sheet>
</template>

<style lang="scss" scoped>
.bottomSheetInner {
  padding: 8px 0 24px;
  border-radius: 16px 16px 0 0 !important;
}
</style>
<style lang="scss">
.v-bottom-sheet {
  background-color: rgba(0, 0, 0, 0.6);

  &__content {
    box-shadow: unset !important;
    margin: 0 auto !important;
  }
}
</style>
