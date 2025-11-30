<script setup>
import TextField from '@/components/TextField.vue'

const model = defineModel()
const onClearPressed = () => {
  model.value = ''
}
</script>

<template>
  <v-app-bar elevation="0" color="primary" height="54" class="px-4">
    <div class="w-100 pb-4">
      <TextField
        small
        placeholder="検索ワード"
        v-model="model"
        :appendInnerIcon="model ? 'close' : ''"
        @click-icon="onClearPressed"
      />
    </div>
  </v-app-bar>
</template>
