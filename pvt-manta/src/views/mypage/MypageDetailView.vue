<script setup>
import { ref, computed, onMounted } from 'vue'
import { usePageDataStore } from '@/store'
import { useRouter } from 'vue-router'
import accountDetail from '@/assets/json/accountDetail.json'
import ButtonContainer from '@/components/ButtonContainer.vue'
import Alert from '@/components/Alert.vue'
import ContactItem from '@/components/ContactItem.vue'
import TextField from '@/components/TextField.vue'
import PageInner from '@/components/PageInner.vue'
import CommonDialog from '@/components/CommonDialog.vue'

const router = useRouter()
const mailAddress = 'kawaguchi@manta.jp'
const relationshipValue = ref(null)
const keyValue = ref(null)
const isChangeRelation = ref(false)
const testDialog = ref(false)
const deleteDialog = ref(false)
const isErrorInput = ref(false)
const selectedType = computed(() => {
  switch (accountDetail.type) {
    case 0:
      return 'メールアドレス'
    case 1:
      return 'LINE'
    case 2:
      return '端末'
  }
})

const onClickTestSend = () => {
  testDialog.value = false
}
const onClickConfirm = () => {
  isChangeRelation.value = false
}
const onClickDelete = () => {
  deleteDialog.value = false
  router.push('/mypage')
}

onMounted(() => {
  usePageDataStore().update({
    headerType: 'back',
  })
})
</script>
<template>
  <PageInner>
    <div class="mypageDetail">
      <div class="mypageDetail__title">連絡先詳細</div>
      <div class="mypageDetail__body">
        <div :class="[{ 'mb-6': accountDetail.alert.isAlert }]">
          <div class="mypageDetail__cardTop">
            <div class="mypageDetail__cardTitle">{{ selectedType }}</div>
            <v-chip v-if="accountDetail.isSignin" color="primary" size="x-small">
              <span class="mypageDetail__cardStatus">ログイン中</span>
            </v-chip>
          </div>
          <div
            :class="[
              'mypageDetail__cardAddress',
              { 'mypageDetail__cardAddress--hasReceiveTest': accountDetail.type !== 1 },
            ]"
          >
            {{ accountDetail.name }}
          </div>
          <ButtonContainer
            v-if="accountDetail.type !== 1"
            type="text"
            label="受信テスト"
            size="small"
            prependIcon="mail"
            @click="testDialog = true"
          />
          <CommonDialog v-model="testDialog" title="受信テスト">
            <div class="Dialog__inner">
              <div class="Dialog__text">下記メールアドレスに受信テスト用メールを送信します。よろしいですか？</div>
              <div class="Dialog__mailaddress">{{ accountDetail.name }}</div>
            </div>
            <div class="Dialog__buttonArea">
              <span class="Dialog__button">
                <ButtonContainer type="outlined" label="キャンセル" class="w-100" @click="testDialog = false" />
              </span>
              <a :href="'mailto:' + mailAddress" class="Dialog__button">
                <ButtonContainer label="送信" class="w-100" @click="onClickTestSend" />
              </a>
            </div>
          </CommonDialog>
        </div>
        <div class="mypageDetail__alert">
          <Alert
            v-if="accountDetail.alert.isAlert"
            :isBgColor="true"
            :isIcon="true"
            :message="accountDetail.alert.message"
          />
        </div>
        <div v-if="accountDetail.type === 0" class="mypageDetail__relationshipArea">
          <div class="mypageDetail__currentRelationship">
            <div>
              <div class="mypageDetail__relationshipTitle">学生本人との続柄</div>
              <div class="mypageDetail__relationship">
                {{ accountDetail.selectRelation }}
              </div>
            </div>
            <ButtonContainer
              v-if="!isChangeRelation"
              type="outlined"
              label="変更"
              size="small"
              @click="isChangeRelation = true"
            />
          </div>
          <div v-if="isChangeRelation" class="mypageDetail__relationshipChangeArea">
            <v-radio-group v-model="relationshipValue" hideDetails>
              <ContactItem
                v-for="item in accountDetail.relationship"
                :key="item"
                :label="item.label"
                :description="item.description"
                :value="item.value"
                class="pb-6"
              />
            </v-radio-group>
            <TextField
              v-if="accountDetail.relationship.find(item => item.value === relationshipValue)?.signKey"
              label="登録キー"
              v-model="keyValue"
              class="pb-6"
              :hasError="isErrorInput"
            />
            <div class="mypageDetail__buttonArea">
              <ButtonContainer
                type="outlined"
                label="キャンセル"
                class="mypageDetail__button"
                @click="isChangeRelation = false"
              />
              <ButtonContainer label="決定" class="mypageDetail__button" @click="onClickConfirm" />
            </div>
          </div>
        </div>
        <div class="mypageDetail__delete">
          <ButtonContainer
            type="text"
            label="この連絡先を削除する"
            prependIcon="trash"
            color="attention"
            @click="deleteDialog = true"
          />
          <CommonDialog v-model="deleteDialog" title="この連絡先を削除しますか？">
            <div class="Dialog__inner">
              <div class="Dialog__mailaddress Dialog__mailaddress--delete">{{ accountDetail.name }}</div>
              <Alert
                :isBgColor="true"
                :isIcon="true"
                message="この端末にログイン中です"
                description="削除すると強制的にログアウトされます"
              />
              <div v-if="accountDetail.type === 2" class="Dialog__appAttention">
                アプリそのものを削除するには、お使いの端末からアンインストールしてください。
              </div>
            </div>
            <div class="Dialog__buttonArea">
              <ButtonContainer
                class="Dialog__button"
                type="outlined"
                label="キャンセル"
                @click="deleteDialog = false"
              />
              <ButtonContainer class="Dialog__button" label="削除" color="attention" @click="onClickDelete" />
            </div>
          </CommonDialog>
        </div>
      </div>
    </div>
  </PageInner>
</template>

<style lang="scss" scoped>
.mypageDetail {
  &__title {
    @include font-title-large-2;
    padding: 24px 16px;
    border-bottom: 1px solid $color-gray-300-disabled;
  }
  &__body {
    padding: 24px 16px 20px;
  }
  &__cardTop {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  &__cardTitle {
    @include font-body-medium-2;
    color: $color-gray-700-secondary;
  }
  &__cardStatus {
    font-weight: bold;
  }
  &__cardAddress {
    @include font-title-small;
    &--hasReceiveTest {
      margin-bottom: 24px;
    }
  }
  &__alert {
    padding-bottom: 24px;
    margin-bottom: 24px;
    border-bottom: 1px solid $color-gray-300-disabled;
  }
  &__relationshipArea {
    margin-bottom: 24px;
    border-bottom: 1px solid $color-gray-300-disabled;
  }
  &__currentRelationship {
    display: flex;
    align-items: center;
    justify-content: space-between;
    color: $color-gray-700-secondary;
    margin-bottom: 24px;
  }
  &__relationshipTitle {
    @include font-body-medium-2;
    margin-bottom: 20px;
  }
  &__relationship {
    @include font-title-small;
  }
  &__buttonArea {
    width: 100%;
    margin-bottom: 24px;
    display: flex;
    align-items: center;
    flex: 1;
    gap: 16px;
  }
  &__button {
    flex: 1;
  }
  &__delete {
    text-align: center;
  }
}
.Dialog {
  &__inner {
    padding: 8px 16px 24px;
  }
  &__text {
    @include font-body-medium;
    margin-bottom: 24px;
  }
  &__mailaddress {
    @include font-title-small-2;
    &--delete {
      @include font-title-small;
      margin-bottom: 24px;
    }
  }
  &__appAttention {
    @include font-label-large;
    margin-top: 24px;
  }
  &__buttonArea {
    padding: 16px;
    width: 100%;
    display: flex;
    align-items: center;
    gap: 16px;
  }
  &__button {
    display: block;
    flex: 1;
  }
}
</style>
