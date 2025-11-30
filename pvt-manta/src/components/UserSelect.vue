<script setup>
import { useRouter } from 'vue-router'
import BottomSheet from '@/components/BottomSheet.vue'
import ButtonContainer from '@/components/ButtonContainer.vue'
import StudentsItem from '@/components/StudentsItem.vue'

const props = defineProps({
  accounts: {
    type: Array, // [{name: String, color: String, isCurrent: Boolean, noCheck: Number}]
    required: true,
  },
  isAll: {
    type: Boolean,
    default: false,
  },
})
const model = defineModel()
const router = useRouter()

const onClickAddID = () => {
  router.push('/signup')
}
</script>

<template>
  <BottomSheet v-model="model">
    <StudentsItem name="全員" :selected="props.isAll" :count="0" />
    <div class="bottomSheetBorder my-2 mx-5"></div>
    <StudentsItem
      v-for="item in props.accounts"
      :key="item"
      :name="item.name"
      :color="item.color"
      :selected="item.isCurrent"
      :count="item.noCheck"
    />
    <div class="bottomSheetBorder"></div>
    <div class="mt-8 mb-2 d-flex justify-center">
      <ButtonContainer type="text" label="IDを追加" prependIcon="add" class="pa-0" @click="onClickAddID" />
    </div>
  </BottomSheet>
</template>

<style lang="scss" scoped>
.bottomSheetBorder {
  border-bottom: 1px solid $color-gray-300-disabled;
}
</style>
