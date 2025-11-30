<script setup>
import IconContainer from '@/components/IconContainer.vue'

const props = defineProps({
  type: {
    type: String,
    required: true,
  },
})
</script>
<template>
  <div v-if="props.type === 'confirmed'" class="icon">
    <IconContainer color="success" type="okFilled" size="16" />
    <div class="confirmed__text">
      {{ '先生確認済' }}
    </div>
  </div>
  <div v-else-if="props.type === 'isReply'" class="icon">
    <div class="replied__text">
      {{ '返信あり' }}
    </div>
    <IconContainer color="success" type="okFilled" size="16" />
  </div>
  <div v-else-if="type === 'iconOnly'">
    <IconContainer color="success" type="okFilled" size="16" />
  </div>
</template>

<style scoped lang="scss">
.icon {
  display: flex;
  align-items: center;
  .confirmed__text {
    @include font-label-small-2;
    padding-left: 2px;
    color: $color-success;
  }
  .replied__text {
    @include font-label-small-2;
    margin-right: 8px;
    color: $color-success;
  }
}
</style>
