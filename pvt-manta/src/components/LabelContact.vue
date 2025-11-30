<script setup>
import LabelCheck from '@/components/LabelCheck.vue'

const props = defineProps({
  contactItems: {
    type: Array,
    default: () => [],
  },
})
</script>

<template>
  <ul class="labelContact">
    <template v-if="props.contactItems.length">
      <li class="contactList" v-for="item in props.contactItems" :key="item.key">
        <div class="contactList__text">
          {{ item.title }}
        </div>
        <div>
          <!--登録済かつ返信あり-->
          <template v-if="item.isReply">
            <LabelCheck type="isReply" />
          </template>
          <!--登録済かつ確認済-->
          <template v-else-if="item.isCheck">
            <LabelCheck type="iconOnly" />
          </template>
        </div>
      </li>
    </template>
    <template v-else>
      <div class="text-gray500_placeholder">{{ '-' }}</div>
    </template>
  </ul>
</template>

<style scoped lang="scss">
.labelContact {
  width: 100%;
}

.contactList {
  display: flex;
  align-items: center;
  justify-content: space-between;
  list-style: none;
  flex: 1;
  height: 20px;
  color: $color-primary;
  &__text {
    @include font-label-large-2;
  }
}
</style>
