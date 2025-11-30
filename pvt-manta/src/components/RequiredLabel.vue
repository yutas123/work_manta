<script setup>
const props = defineProps({
  type: {
    type: String,
    required: true,
    default: 'optional',
  },
})
</script>

<template>
  <v-chip
    class="font-weight-bold"
    :color="props.type == 'required' ? 'attention' : 'gray500_placeholder'"
    variant="flat"
    size="small"
    label
  >
    <span v-if="props.type == 'required'">必須</span>
    <span v-else>任意</span>
  </v-chip>
</template>
