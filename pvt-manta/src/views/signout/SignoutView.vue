<script setup>
import { onMounted } from 'vue'
import { usePageDataStore } from '@/store'
import { useRouter } from 'vue-router'
import ButtonContainer from '@/components/ButtonContainer.vue'
import PageInner from '@/components/PageInner.vue'

const pageDataStore = usePageDataStore()
const router = useRouter()

const onClickLogin = () => {
  router.push('/signin')
}

onMounted(() => {
  pageDataStore.update({
    headerType: 'login',
    isShowBottomNav: false,
  })
})
</script>

<template>
  <PageInner>
    <div class="px-4">
      <div class="signoutTitle">ログアウトしました</div>
      <div class="signoutText">
        ログアウトされました。<br />
        操作を行うには再度ログインしてください。
      </div>
    </div>
    <div class="mx-4 my-5">
      <ButtonContainer label="ログイン" class="w-100" @click="onClickLogin" />
    </div>
  </PageInner>
</template>

<style lang="scss" scoped>
.signoutTitle {
  @include font-title-large-2;
  margin: 24px 0;
}
.signoutText {
  @include font-label-large;
  margin-bottom: 24px;
}
</style>
