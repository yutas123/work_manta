<script setup>
import { ref, onMounted } from 'vue'
import { usePageDataStore } from '@/store'
import { useRouter } from 'vue-router'
import selectRelationship from '@/assets/json/selectRelationship.json'
import ContactItem from '@/components/ContactItem.vue'
import TextField from '@/components/TextField.vue'
import ButtonContainer from '@/components/ButtonContainer.vue'
import PageInner from '@/components/PageInner.vue'

const pageDataStore = usePageDataStore()
const router = useRouter()

const entryKeyValue = ref(null)
const relationshipValue = ref(null)
const isErrorInput = ref(false)
const onClickNext = () => {
  if (relationshipValue.value) {
    router.push(selectRelationship.link)
  } else {
    //続柄未選択時の処理
  }
}
onMounted(() => {
  pageDataStore.update({
    headerType: selectRelationship.type === 2 ? 'back' : 'login',
    isShowBottomNav: false,
  })
})
</script>

<template>
  <PageInner>
    <div class="relationship">
      <div class="relationship__titleWrapper">
        <div class="relationship__school">{{ selectRelationship.school }}</div>
        <div class="relationship__name">{{ selectRelationship.name }}様</div>
      </div>
      <div class="relationship__detailWrapper">
        <div class="relationship__detail">上記の内容で登録を行います。お名前に間違いがないことをご確認ください。</div>
        <div class="relationship__detail--attention">
          ※別の人の名前が表示される場合は、配布された登録手順書が誤っています。他人の登録手順書は使用できません。<br />
          ※登録手順書を紛失した場合、学校から再発行してもらってください。
        </div>
      </div>
      <div class="relationship__selectTitle">登録する連絡先の種別（学生本人との続柄）を選択してださい。</div>
      <v-radio-group v-model="relationshipValue" hideDetails>
        <template v-for="item in selectRelationship.choices" :key="item">
          <ContactItem :label="item.label" :description="item.description" :value="item.value" class="pb-6" />
          <TextField
            v-if="item.hasEntryKey && relationshipValue === item.value"
            label="登録キー"
            v-model="entryKeyValue"
            class="pb-6"
            :hasError="isErrorInput"
          />
        </template>
      </v-radio-group>
      <div class="relationship__bottomArea">
        <div class="relationship__bottomAreaInner">
          <ButtonContainer
            v-if="selectRelationship.type !== 2"
            type="outlined"
            label="前へ"
            class="relationship__button"
            @click="$router.back()"
          />
          <ButtonContainer label="次へ" class="relationship__button" @click="onClickNext()" />
        </div>
      </div>
    </div>
  </PageInner>
</template>

<style lang="scss" scoped>
.relationship {
  padding: 24px 16px 80px;
  &__titleWrapper {
    text-align: center;
    margin-bottom: 40px;
  }
  &__school {
    @include font-label-small;
    margin-bottom: 16px;
  }
  &__name {
    @include font-title-large-2;
  }
  &__detailWrapper {
    margin-bottom: 40px;
  }
  &__detail {
    @include font-body-medium;
    margin-bottom: 24px;
    &--attention {
      @include font-label-small;
      color: $color-attention;
    }
  }
  &__selectTitle {
    @include font-body-medium;
    margin-bottom: 24px;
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
