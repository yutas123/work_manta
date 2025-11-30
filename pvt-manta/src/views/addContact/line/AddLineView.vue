<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { onMounted } from 'vue'
import { usePageDataStore } from '@/store'
import ButtonContainer from '@/components/ButtonContainer.vue'
import RadioButton from '@/components/RadioButton.vue'
import PageInner from '@/components/PageInner.vue'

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

const router = useRouter()
const selectedValue = ref(null)
const onDecisionClicked = () => {
  router.push({ path: '/add-line/check', query: { key: route.query.key } })
}
</script>

<template>
  <PageInner>
    <v-container>
      <div class="addLINE">
        <div class="addLINE__title">LINEアカウントの登録</div>
        <div class="addLINE__description">「自分のLINE」か「家族のLINE」のどちらかを選択してください。</div>
        <v-radio-group v-model="selectedValue">
          <RadioButton label="自分のLINE" value="0" :isDisabled="false" />
          <RadioButton label="家族のLINE" value="1" :isDisabled="false" />
        </v-radio-group>
        <div class="addLINE__button">
          <div class="addLINE__buttonItem">
            <ButtonContainer type="outlined" label="キャンセル" class="w-100" @click="$router.back()" />
          </div>
          <div class="addLINE__buttonItem">
            <ButtonContainer label="決定" class="w-100" @click="onDecisionClicked" />
          </div>
        </div>
      </div>
    </v-container>
  </PageInner>
</template>

<style scoped lang="scss">
.addLINE {
  color: $color-gray-900-primary;
  &__title {
    @include font-title-large-2;
  }
  &__description {
    @include font-label-large;
    padding: 12px 0 48px;
  }
  &__cautionNote {
    @include font-label-small;
  }

  &__button {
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
