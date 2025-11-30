<script setup>
import { onMounted } from 'vue'
import { usePageDataStore } from '@/store'
import PageInner from '@/components/PageInner.vue'
import OfficialBadgeLINE from '@/components/OfficialBadgeLINE.vue'
// ダミーjson
import addLine from '@/assets/json/addLine.json'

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
    <div class="signupLine">
      <div class="signupLine__title">公式アカウントを友だち追加</div>
      <div class="signupLine__head">
        <div>下記「友だち追加」ボタンよりさくら連絡網の公式アカウントを友だち追加してください。</div>
        <div class="signupLine__badge">
          <OfficialBadgeLINE :link="addLine.url" />
        </div>
      </div>
      <div class="signupLine__body">
        <div class="signupLine__item">
          <div class="signupLine__itemTitle">初めて登録される方</div>
          <div>友だちに追加されるとシステムより登録案内のメッセージが届きます。</div>
        </div>
        <div class="signupLine__item">
          <div class="signupLine__itemTitle">すでに登録された方</div>
          <div>LINEが起動しますので、画面下部の「さくら連絡網メニュー」から兄弟登録をしてください。</div>
        </div>
        <div class="signupLine__item signupLine__item--gray">
          <div class="signupLine__itemTitle">登録解除について</div>
          <div>
            LINEでのお知らせが不要になった場合はブロックをしてください。<br />
            卒業などで登録が解除された場合はシステムよりメッセージが届きますので、この場合もブロックしてください。
          </div>
        </div>
      </div>
    </div>
  </PageInner>
</template>

<style lang="scss" scoped>
.signupLine {
  padding: 24px 16px;
  &__title {
    @include font-title-large-2;
    margin-bottom: 24px;
  }
  &__head {
    display: flex;
    flex-direction: column;
    gap: 24px;
    padding-bottom: 40px;
    margin-bottom: 40px;
    border-bottom: 1px solid $color-gray-300-disabled;
  }
  &__badge {
    display: flex;
    justify-content: center;
    button {
      width: 122px;
      height: 38px;
      box-shadow: 0px 2px 4px 0px rgba(0, 0, 0, 0.16);
      border-radius: 4px;
    }
  }
  &__body {
    display: flex;
    flex-direction: column;
    gap: 40px;
  }
  &__item {
    display: flex;
    flex-direction: column;
    gap: 24px;
    &Title {
      @include font-title-small-2;
    }
    &--gray {
      padding: 24px 16px;
      border-radius: 8px;
      background-color: $color-gray-100;
    }
  }
}
</style>
