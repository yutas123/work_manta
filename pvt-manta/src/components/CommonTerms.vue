<script setup>
import { ref } from 'vue'
import PageInner from '@/components/PageInner.vue'
import ButtonContainer from '@/components/ButtonContainer.vue'
import CheckBox from '@/components/CheckBox.vue'

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  externalLink: {
    type: String,
    required: false,
  },
  terms: {
    type: String,
    required: true,
  },
  next: {
    type: String,
    required: true,
  },
  showPrevButton: {
    type: Boolean,
    default: true,
  },
})

const termsValue = ref([])
</script>

<template>
  <PageInner>
    <div class="terms">
      <div class="terms__content">
        <div class="terms__title">{{ props.title }}</div>
        <div class="terms__descriptionWrapper">
          <div class="terms__description">
            利用規約の内容をお読みいただき、規約に同意する場合は「利用規約に同意する」にチェックを入れて「利用を開始する」ボタンを押してください。
          </div>
          <div class="terms__attention">※同意しない場合はサービスをご利用いただくことができません。</div>
          <ButtonContainer
            class="mt-4"
            v-if="props.externalLink"
            type="text"
            label="利用規約の改訂についてはこちら"
            size="small"
            appendIcon="arrowRight"
            :onclick="`OpenAnotherBrowser(${props.externalLink})`"
          />
        </div>
        <div class="terms__detail">
          <div class="terms__detailInner">{{ props.terms }}</div>
        </div>
        <CheckBox class="terms__checkBox" v-model="termsValue" label="利用規約に同意する" value="true" />
      </div>
      <div class="terms__bottomArea">
        <div class="terms__bottomAreaInner">
          <div v-if="props.showPrevButton" class="terms__button">
            <ButtonContainer type="outlined" label="前へ" class="w-100" @click="$router.back()" />
          </div>
          <RouterLink class="terms__button" :to="props.next">
            <ButtonContainer label="利用を開始する" class="w-100" />
          </RouterLink>
        </div>
      </div>
    </div>
  </PageInner>
</template>

<style lang="scss" scoped>
.terms {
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
  &__descriptionWrapper {
    margin-bottom: 24px;
    flex: 0 0 auto;
  }
  &__description {
    @include font-label-large;
    padding-bottom: 16px;
  }
  &__attention {
    @include font-label-small;
  }
  &__detail {
    min-height: 160px;
    overflow-y: scroll;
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
