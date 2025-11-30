<script setup>
import { defineProps } from 'vue'
import IconSelect from '@/components/IconContainer.vue'
const props = defineProps({
  type: {
    type: String,
    required: true,
  },
  color: {
    type: String,
  },
  iconSize: {
    type: String,
  },
})
</script>

<template>
  <v-btn variant="text" icon :ripple="{ class: 'text-primary' }" class="sp-hover-none-btn">
    <IconSelect :type="props.type" :color="props.color" :size="props.iconSize" />
  </v-btn>
</template>

<style lang="scss">
@media (hover: none) {
  .sp-hover-none-btn .v-btn__overlay {
    background-color: transparent !important;
  }
}
</style>
