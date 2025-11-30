<script setup>
const props = defineProps({
  rounded: {
    type: Boolean,
    default: false
  },
  size: {
    type: String,
    default: "20"
  }

})
</script>

<template>
  <v-icon>
    <img :class="[ {'rounded': props.rounded}]" :width="props.size" alt="" src="@/assets/images/application.png" />
  </v-icon>
</template>