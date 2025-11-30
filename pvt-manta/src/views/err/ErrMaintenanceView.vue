<script setup>
import { onMounted } from 'vue'
import { usePageDataStore } from '@/store'
import IconContainer from '@/components/IconContainer.vue'
import PageInner from '@/components/PageInner.vue'

const pageDataStore = usePageDataStore()

onMounted(() => {
  pageDataStore.update({
    headerType: 'login',
    isShowBottomNav: false,
  })
})
</script>

<template>
  <PageInner>
    <div class="errMaintenance">
      <IconContainer type="spana" size="56" color="gray500_placeholder" class="mb-6" />
      <div class="errMaintenance__title">現在メンテナンス中です</div>
      <div class="errMaintenance__text">
        ご迷惑をおかけし申し訳ありません<br />
        時間を置いて再度お越しください
      </div>
    </div>
  </PageInner>
</template>

<style lang="scss" scoped>
.errMaintenance {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: $color-primary-50;
  &__title {
    @include font-title-large-2;
    margin-bottom: 24px;
  }
  &__text {
    @include font-label-large;
    text-align: center;
  }
}
</style>
