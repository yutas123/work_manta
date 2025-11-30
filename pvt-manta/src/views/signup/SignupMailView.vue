<script setup>
import { onMounted } from 'vue'
import { usePageDataStore } from '@/store'
import PageInner from '@/components/PageInner.vue'
import ButtonContainer from '@/components/ButtonContainer.vue'
//  メールアドレス
const sendMailAddress = 'kawaguchi@manta.jp'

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
    <div class="signupMail">
      <div class="signupMail__title">メールで登録する</div>
      <div class="signupMail__item">
        <div class="signupMail__itemTitle">1.登録用メールを送信</div>
        <div>下記「登録用メールを送信」ボタンよりメールを送信してください。</div>
        <a :href="`mailto:${sendMailAddress}`">
          <ButtonContainer label="登録用メールを送信" class="w-100" />
        </a>
        <ul class="signupMail__itemCaution">
          <li>
            メールアプリがうまく起動しない場合は<br />
            <a href="mailto:reg.school-i.net">reg.school-i.net</a>まで手動で空メールを送信してください。
          </li>
          <li>
            登録用のメールが届かない場合は<br />
            迷惑メール設定の指定受信設定に<br />
            ドメイン@school-i.netを追加してください。
          </li>
        </ul>
      </div>
      <div class="signupMail__item">
        <div class="signupMail__itemTitle">2.システムメール確認</div>
        <div>登録用のシステムメールが自動返信されますので、案内に従って登録を続けてください。</div>
      </div>
    </div>
  </PageInner>
</template>

<style lang="scss" scoped>
.signupMail {
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  gap: 48px;
  &__title {
    @include font-title-large-2;
  }
  &__item {
    display: flex;
    flex-direction: column;
    gap: 24px;
    &Title {
      @include font-body-medium-2;
    }
    &Caution {
      @include font-label-small;
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 16px;
      li {
        padding-left: 14px;
        position: relative;
        &::before {
          content: '※';
          position: absolute;
          left: 0;
          top: 0;
        }
        a {
          color: $color-primary;
          text-decoration: underline;
        }
      }
    }
  }
}
</style>
