<script setup>
import { ref } from 'vue'
import CheckListItem from '@/components/CheckListItem.vue'

const props = defineProps({
  items: {
    type: Array,
    required: true,
  },
})

const model = defineModel()
const checkList = ref(Array(props.items.length))
const update = () => {
  model.value = checkList.value
}
</script>
<template>
  <template v-for="(item, index) in props.items" :key="index">
    <CheckListItem
      :title="item.title"
      :isSingleSelect="item.isSingleSelect"
      :isRequiredMark="item.isRequiredMark"
      :items="item.items"
      v-model="checkList[index]"
      @update:model-value="update"
      class="pt-4"
    />
  </template>
</template>
