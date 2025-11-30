<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { onMounted } from 'vue'
import { usePageDataStore } from '@/store'
import ButtonContainer from '@/components/ButtonContainer.vue'
import PageInner from '@/components/PageInner.vue'
import RadioButton from '@/components/RadioButton.vue'

const route = useRoute()

//ヘッダー切り替え
const pageDataStore = usePageDataStore()
onMounted(() => {
  pageDataStore.update({
    headerType: 'back',
    isShowBottomNav: true,
    isShowHeader: true,
  })
})
const selectedValue = ref(null)
const router = useRouter()
const onDecisionClicked = () => {
  router.push({ path: '/add-app/check', query: { key: route.query.key } })
}
</script>

<template>
  <PageInner>
    <v-container>
      <div class="addApp">
        <div class="addApp__title">アプリアカウントの登録</div>
        <div class="addApp__description">「自分のアプリ」か「家族のアプリ」のどちらかを選択してください。</div>
        <v-radio-group v-model="selectedValue">
          <RadioButton label="自分のアプリ" value="0" :isDisabled="false" />
          <RadioButton label="家族のアプリ" value="1" :isDisabled="false" />
        </v-radio-group>
        <div class="addApp__button">
          <div class="addApp__buttonItem">
            <ButtonContainer type="outlined" label="キャンセル" class="w-100" @click="router.back()" />
          </div>
          <div class="addApp__buttonItem">
            <ButtonContainer label="決定" class="w-100" @click="onDecisionClicked" />
          </div>
        </div>
      </div>
    </v-container>
  </PageInner>
</template>

<style scoped lang="scss">
.addApp {
  &__title {
    @include font-title-large-2;
  }
  &__description {
    @include font-body-small;
    padding: 12px 0 48px;
  }
  &__cautionNote {
    @include font-label-small;
  }

  &__button {
    background-color: $color-white;
    display: flex;
    align-items: center;
    gap: 16px;
    flex: 1;
    z-index: 1000;
  }
  &__buttonItem {
    flex: 1;
    box-shadow: 0px -1px 4px 0px rgba(0, 0, 0, 0.16);
  }
}
</style>
