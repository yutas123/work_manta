<script setup>
import IconContainer from './IconContainer.vue'
const props = defineProps({
  type: {
    type: String,
    required: true,
  },
  text: {
    type: String,
  },
})
</script>

<template>
  <v-btn
    :color="props.type === 'pageLinkTop' ? 'gray500_placeholder' : 'primary'"
    :size="props.type === 'pageLinkTop' ? '48' : '64'"
    icon
  >
    <IconContainer
      :type="props.type"
      :size="props.type === 'add' ? '32' : '24'"
      color="white"
      v-if="props.type === 'add' || props.type === 'pageLinkTop'"
    />
    <span class="FABText font-weight-bold" v-else-if="props.type === 'health'">健康<br />チェック</span>
    <span class="FABText font-weight-bold" v-else-if="props.type === 'contact'">学校へ<br />連絡</span>
  </v-btn>
</template>

<style lang="scss" scoped>
.FABText {
  @include font-label-small;
  letter-spacing: 0;
}
</style>
