<script setup>
import { onMounted } from 'vue'
import { usePageDataStore } from '@/store'
import ButtonContainer from '@/components/ButtonContainer.vue'
import PageInner from '@/components/PageInner.vue'

const pageDataStore = usePageDataStore()

const mailAddress = 'kawaguchi@manta.jp'

onMounted(() => {
  pageDataStore.update({
    headerType: 'login',
    isShowBottomNav: false,
  })
})
</script>

<template>
  <PageInner>
    <div class="errSignin__contentWrapper">
      <div class="errSignin__title">エラーが発生しました</div>
      <div class="errSignin__text">
        有効期限が過ぎたか、登録情報を確認できませんでした。<br />
        メールの場合は、以下の送信ボタンから空メールを再度送信してください。
      </div>
    </div>
    <div class="errSignin__buttonWrapper">
      <a :href="'mailto:' + mailAddress">
        <ButtonContainer label="登録用メールを送信" class="w-100" />
      </a>
    </div>
  </PageInner>
</template>

<style lang="scss" scoped>
.errSignin {
  &__contentWrapper {
    padding: 24px 16px;
  }
  &__title {
    @include font-title-large-2;
    margin-bottom: 24px;
  }
  &__text {
    @include font-label-large;
  }
  &__buttonWrapper {
    padding: 20px 16px;
  }
}
</style>
