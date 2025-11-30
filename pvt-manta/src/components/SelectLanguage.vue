<script setup>
import { onMounted } from 'vue'
import IconContainer from '@/components/IconContainer.vue'

const props = defineProps({
  languages: {
    type: Array, // [{name: String, value: String, isSelect: Boolean}]
    required: true,
  },
})
const model = defineModel()
const emits = defineEmits(['selectLang'])

onMounted(() => {
  model.value = props.languages.find(el => el.isSelect).value
})
</script>

<template>
  <v-select
    v-model="model"
    variant="outlined"
    :items="props.languages"
    item-title="name"
    item-value="value"
    density="compact"
    color="gray500_placeholder"
    class="w-100"
    bg-color="white"
    hide-details
    @update:modelValue="emits('selectLang', model)"
  >
    <template v-slot:prepend-inner>
      <IconContainer type="language" color="gray500_placeholder" size="16" />
    </template>
  </v-select>
</template>
