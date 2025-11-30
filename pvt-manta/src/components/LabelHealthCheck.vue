<script setup>
import LabelCheck from '@/components/LabelCheck.vue'

const props = defineProps({
  registered: {
    type: Boolean,
    required: true,
  },
  isCheck: {
    type: Boolean,
    required: true,
  },
})
</script>

<template>
  <div class="healthCheck">
    <!--登録済-->
    <template v-if="props.registered">
      <div class="registered">
        <div class="registered__text">{{ '登録済' }}</div>
        <div class="registered__case">
          <!--登録済かつ確認済-->
          <template v-if="props.isCheck">
            <LabelCheck type="iconOnly" />
          </template>
        </div>
      </div>
    </template>
    <template v-else>
      <div class="text-gray500_placeholder">{{ '-' }}</div>
    </template>
  </div>
</template>
<style scoped lang="scss">
.healthCheck {
  width: 100%;
}

.registered {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex: 1;
  &__text {
    @include font-label-large-2;
    color: $color-primary;
  }
  &__case {
    display: flex;
    align-items: center;
  }
}
</style>
