<script setup>
import { ref, onMounted } from 'vue'
import { usePageDataStore } from '@/store'
import CheckBox from '@/components/CheckBox.vue'
import selectPrivacy from '@/assets/json/selectPrivacy.json'
import ButtonContainer from '@/components/ButtonContainer.vue'
import PageInner from '@/components/PageInner.vue'
const privacyValue = ref([])

const pageDataStore = usePageDataStore()

onMounted(() => {
  pageDataStore.update({
    headerType: selectPrivacy.type === 2 ? 'back' : 'login',
    isShowBottomNav: false,
  })
})
</script>
<template>
  <PageInner>
    <div class="privacy">
      <div class="privacy__content">
        <div class="privacy__title">さくら連絡網 個人情報の取り扱い</div>
        <div class="privacy__description">
          個人情報の取り扱いについて確認し、チェックボックスにチェックを入れて「次へ」ボタンを押してください。
        </div>
        <div class="privacy__detail">
          {{ selectPrivacy.privacy }}
        </div>
        <CheckBox
          class="privacy__checkBox"
          v-model="privacyValue"
          label="個人情報の取り扱いについて同意する"
          value="true"
        />
      </div>
      <div class="privacy__bottomArea">
        <div class="privacy__bottomAreaInner">
          <div v-if="selectPrivacy.type !== 2" class="privacy__button">
            <ButtonContainer type="outlined" label="前へ" class="w-100" @click="$router.back()" />
          </div>
          <RouterLink class="privacy__button" :to="!Boolean(privacyValue[0]) ? '' : selectPrivacy.link">
            <ButtonContainer label="次へ" class="w-100" />
          </RouterLink>
        </div>
      </div>
    </div>
  </PageInner>
</template>

<style lang="scss" scoped>
.privacy {
  padding: 24px 16px 104px;
  height: 100%;
  &__content {
    height: 100%;
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
  }
  &__title {
    @include font-title-large-2;
    margin-bottom: 40px;
    text-align: center;
    flex: 0 0 auto;
  }
  &__description {
    @include font-label-large;
    margin-bottom: 24px;
    flex: 0 0 auto;
  }
  &__detail {
    overflow-y: scroll;
    min-height: 160px;
    @include font-label-large;
    border: 1px solid $color-gray-500-placeholder;
    border-radius: 4px;
    padding: 16px 12px;
    margin-bottom: 24px;
    white-space: pre-line;
    flex: 1 0 0;
  }
  &__checkBox {
    margin: 0 auto;
    flex: 0 0 auto;
  }
  &__bottomArea {
    background-color: $color-white;
    z-index: 9999;
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 80px;
    box-shadow: 0px -1px 4px 0px rgba(0, 0, 0, 0.16);
  }
  &__bottomAreaInner {
    display: flex;
    align-items: center;
    flex: 1;
    gap: 16px;
    max-width: 704px;
    margin: 0 auto;
    padding: 16px;
  }
  &__button {
    flex: 1;
  }
}
</style>
