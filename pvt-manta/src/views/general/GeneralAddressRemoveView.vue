<script setup>
import { ref, onMounted } from 'vue'
import { usePageDataStore } from '@/store'
import { useRouter } from 'vue-router'
import accountAddressDelete from '@/assets/json/accountAddressDelete.json'
import Alert from '@/components/Alert.vue'
import PageInner from '@/components/PageInner.vue'
import RadioButton from '@/components/RadioButton.vue'
import ButtonContainer from '@/components/ButtonContainer.vue'

const pageDataStore = usePageDataStore()
const router = useRouter()
const selectAccountValue = ref()

const onClickCancel = () => {
  router.push('/signup/input')
}
const onClickDelete = () => {
  if (selectAccountValue.value) {
    router.push('/message')
  } else {
    //アカウント未選択時の処理
  }
}
onMounted(() => {
  pageDataStore.update({
    headerType: 'login',
    isShowBottomNav: false,
  })
})
</script>
<template>
  <div class="addressRemove">
    <div class="alertArea">
      <div class="alertArea__inner">
        {{ accountAddressDelete.message }}
      </div>
    </div>
    <PageInner class="pageInner-custom">
      <div class="addressRemove__title">
        <span class="addressRemove__title--school">
          {{ accountAddressDelete.school }}
        </span>
        <span>{{ accountAddressDelete.account }}</span>
      </div>
      <v-radio-group v-model="selectAccountValue" hide-details class="pt-6 px-4 pb-4">
        <div v-for="item in accountAddressDelete.choices" :key="item" class="mb-6">
          <RadioButton :label="item.label" :value="item.value" class="pa-0 mb-1" />
          <Alert v-if="item.alert" :isIcon="true" :message="item.alert" class="px-0 py-3" />
        </div>
      </v-radio-group>
      <div class="addressRemove__bottomArea">
        <div class="addressRemove__bottomAreaInner">
          <ButtonContainer type="outlined" label="登録中止" class="addressRemove__button" @click="onClickCancel" />
          <ButtonContainer label="削除して登録" class="addressRemove__button" @click="onClickDelete" />
        </div>
      </div>
    </PageInner>
  </div>
</template>

<style lang="scss" scoped>
.pageInner-custom {
  height: fit-content;
  padding-bottom: 80px;
}
.alertArea {
  @include font-body-small;
  color: $color-attention;
  background-color: $color-attention-bg;
  padding: 16px;
  &__inner {
    margin: 0 auto;
    @include sp {
      width: 100%;
    }
    @include tb {
      width: 704px;
    }
  }
}
.addressRemove {
  height: 100%;
  &__title {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 16px;
    border-bottom: 1px solid $color-gray-300-disabled;
    @include font-title-large-2;
    color: $color-primary;
    &--school {
      @include font-label-small;
      color: $color-gray-600;
    }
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
