<script setup>
import IconContainer from '@/components/IconContainer.vue'

const props = defineProps({
  address: {
    type: String,
    default: '',
  },
  index: {
    type: Number,
    required: true,
  },
  isSignin: {
    type: Boolean,
    default: false,
  },
  isAlert: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <div class="addressItem">
    <div>
      <span>{{ props.index + 1 + '.' }}</span>
      <span class="addressItem__title">{{ props.address }}</span>
      <div v-if="isSignin">
        <v-chip color="primary50" variant="flat" size="small" class="mt-4 pa-2">
          <span class="addressItem__login">ログイン中</span>
        </v-chip>
      </div>
    </div>
    <template v-if="isAlert">
      <IconContainer type="attention" color="attention" size="24" />
    </template>
  </div>
</template>

<style lang="scss" scoped>
.addressItem {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border: 1px solid $color-gray-300-disabled;
  border-radius: 4px;
  padding: 16px 12px;
  box-shadow: 0px 2px 4px #001b333d;
  &__title {
    color: $color-gray-900-primary;
    padding: 0 8px;
  }
  &__login {
    @include font-label-small-2;
    color: $color-primary;
    display: block;
    width: 76px;
    padding: 8px;
  }
}
</style>
