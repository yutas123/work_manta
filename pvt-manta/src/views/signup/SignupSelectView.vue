<script setup>
import { onMounted } from 'vue'
import { usePageDataStore } from '@/store'
import PageInner from '@/components/PageInner.vue'
import RecommendBadge from '@/components/RecommendBadge.vue'
import OfficialBadgeApple from '@/components/OfficialBadgeApple.vue'
import OfficialBadgeGoogle from '@/components/OfficialBadgeGoogle.vue'
import ButtonContainer from '@/components/ButtonContainer.vue'

const pageDataStore = usePageDataStore()

//  固定のリンク先
const link = {
  apple: 'https://apps.apple.com/jp/app/%E3%81%95%E3%81%8F%E3%82%89%E9%80%A3%E7%B5%A1%E7%B6%B2/id1467306991',
  google: 'https://play.google.com/store/apps/details?id=jp.manta.sakura&hl=ja',
  terms: 'https://390390.jp/terms/parent/',
  privacy: 'https://www.manta.jp/privacy/',
  manual: 'https://xn--y8jl1nm041aulav72g.jp/manual/manual.html',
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
    <div class="signupSelect">
      <div>
        <div class="signupSelect__title">受け取り方法を選ぶ</div>
        <div class="signupSelect__description">学校からのお知らせを受け取る方法を下記からお選びください。</div>
        <div class="signupSelect__recommend">
          <div class="signupSelect__recommendHead"><RecommendBadge /></div>
          <div class="signupSelect__recommendBadge">
            <OfficialBadgeApple class="signupSelect__recommendBadgeItem" :link="link.apple" />
            <OfficialBadgeGoogle class="signupSelect__recommendBadgeItem" :link="link.google" />
          </div>
        </div>
        <div class="signupSelect__button">
          <RouterLink to="./mail" class="w-100">
            <ButtonContainer type="outlined" label="メールで受け取る" prepend-icon="mail" class="w-100" />
          </RouterLink>
          <RouterLink to="./line" class="w-100">
            <ButtonContainer label="LINEで受け取る" prepend-icon="line" color="line" class="text-white w-100" />
          </RouterLink>
        </div>
      </div>
      <div class="signupSelect__bottomNavi">
        <div class="signupSelect__bottomNaviItem"><a :href="link.terms" target="_blank">利用規約</a></div>
        <div class="signupSelect__bottomNaviItem"><a :href="link.privacy" target="_blank">個人情報保護方針</a></div>
        <div class="signupSelect__bottomNaviItem"><a :href="link.manual" target="_blank">マニュアル</a></div>
      </div>
    </div>
  </PageInner>
</template>

<style lang="scss" scoped>
.signupSelect {
  height: 100%;
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-sizing: border-box;
  &__title {
    @include font-title-large-2;
  }
  &__description {
    @include font-body-small;
    padding: 24px 0;
  }
  &__recommend {
    margin-bottom: 40px;
    &Head {
      text-align: center;
      margin-bottom: 8px;
    }
    &Badge {
      padding: 24px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 16px;
      background-color: $color-primary-50;
      border-radius: 4px;
      &Item {
        width: 100%;
        max-width: 216px;
      }
    }
  }
  &__button {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 24px;
  }
  &__bottomNavi {
    display: flex;
    justify-content: center;
    gap: 18px;
    padding: 40px 0;
    &Item {
      @include font-label-small;
      a {
        color: $color-primary;
      }
    }
  }
}
</style>
