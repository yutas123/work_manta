<script setup>
import PageInner from '@/components/PageInner.vue'
import { format } from 'date-fns'
import { onMounted } from 'vue'
import { usePageDataStore } from '@/store'
import { replaceDateDelimiter } from '@/utils/dateUtil'

// ダミーデータ
import messagePswDetail from '@/assets/json/messagePswDetail.json'
import ButtonContainer from '@/components/ButtonContainer.vue'

const passwordData = messagePswDetail.pswList[0] //先頭1件
const onCopyClicked = () => {
  if (!navigator.clipboard) {
    return
  }
  navigator.clipboard.writeText(passwordData.psw)
}

onMounted(() => {
  usePageDataStore().update({
    headerType: 'back',
  })
})
</script>

<template>
  <PageInner>
    <div class="tmp-password">
      <div class="tmp-password__title">一時パスワード発行</div>
      <div class="tmp-password__inner">
        <div class="tmp-password__bg">
          <span class="tmp-password__school">{{ passwordData.name }}</span>
          <span class="tmp-password__password">{{ passwordData.psw }}</span>
          <span class="tmp-password__limit">
            <span>有効期限：{{ format(replaceDateDelimiter(passwordData.limit), 'yyyy年M月d日 HH:mm') }}</span>
            <span class="tmp-password__expired" v-if="passwordData.isLimit">&nbsp;(期限切れ)</span>
          </span>
        </div>
        <div class="d-flex flex-column align-start">
          <ButtonContainer
            label="パスワードをコピー"
            type="text"
            prepend-icon="copy"
            size="small"
            class="pl-2"
            @click="onCopyClicked"
          />
          <span class="tmp-password__annotation">
            ※ボタンが動作しない場合はテキストを長押しでコピーを実施してください
          </span>
        </div>
      </div>
      <a :href="passwordData.url">
        <ButtonContainer class="w-100" label="ログインはこちら" type="outlined" />
      </a>
    </div>
  </PageInner>
</template>

<style lang="scss" scoped>
.tmp-password {
  display: grid;
  gap: 24px 0;
  padding: 24px 16px;
  color: $color-gray-900-primary;
  .tmp-password__title {
    @include font-title-small-2;
  }
  .tmp-password__inner {
    display: grid;
    gap: 8px 0;
    .tmp-password__bg {
      display: grid;
      place-items: center;
      gap: 24px 0;
      padding: 40px 16px;
      background-color: $color-primary-50;
      border-radius: 8px;
      .tmp-password__school {
        @include font-body-small-2;
      }
      .tmp-password__password {
        @include font-headline-large-2;
        color: $color-primary;
      }
      .tmp-password__limit {
        @include font-label-small-2;
        .tmp-password__expired {
          color: $color-gray-500-placeholder;
        }
      }
    }
    .tmp-password__annotation {
      @include font-label-small;
      color: $color-gray-900-primary;
    }
  }
}
</style>
