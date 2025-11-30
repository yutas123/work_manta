<script setup>
import CommonDialog from '@/components/CommonDialog.vue'
import ButtonContainer from '@/components/ButtonContainer.vue'

const model = defineModel()
const emits = defineEmits(['hiddenMessage'])

const onClickHidden = () => emits('hiddenMessage')
</script>

<template>
  <CommonDialog title="メッセージを非表示にしますか？" v-model="model">
    <div class="px-4 pb-4">
      <p class="pt-2 pb-6 dialog-message">非表示後は絞り込み検索から閲覧できます。</p>
      <div class="d-flex ga-4">
        <ButtonContainer class="flex-1-1-100" label="キャンセル" type="outlined" @click="model = false" />
        <ButtonContainer class="flex-1-1-100" label="非表示にする" @click="onClickHidden" />
      </div>
    </div>
  </CommonDialog>
</template>

<style lang="scss" scoped>
.dialog-message {
  @include font-body-small;
}
</style>
