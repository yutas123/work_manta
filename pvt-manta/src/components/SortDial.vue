<script setup>
import { ref, computed } from 'vue'
import SortChip from './SortChip.vue'
import SortCondition from './SortCondition.vue'
const props = defineProps({
  sortItems: {
    type: Array,
    required: true,
  },
})
let selectedValue = ref('すべて')
let isDropDown = ref(false)
const model = defineModel()
const isFiltered = computed(() => {
  return selectedValue.value !== 'すべて'
})
const resetLabel = () => {
  if (isFiltered.value) {
    selectedValue.value = 'すべて'
    model.value = null
  } else {
    isDropDown.value = !isDropDown.value
  }
}
</script>

<template>
  <v-speed-dial location="bottom center" v-model="isDropDown" :openOnClick="false">
    <template v-slot:activator="{ props: activatorProps }">
      <SortCondition @click="resetLabel" :label="selectedValue" v-bind="activatorProps" :filterFlg="isFiltered" />
    </template>
    <SortChip
      v-for="item in props.sortItems"
      :key="item"
      :label="item.label"
      @click="(selectedValue = item.label), (model = item.value)"
    />
  </v-speed-dial>
</template>
