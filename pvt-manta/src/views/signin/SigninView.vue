<script setup>
import { ref, onMounted } from 'vue'
import { usePageDataStore } from '@/store'
import { useRouter } from 'vue-router'
import CurrentLogin from '@/assets/json/currentLogin.json'
import ButtonContainer from '@/components/ButtonContainer.vue'
import PageInner from '@/components/PageInner.vue'
import TextField from '@/components/TextField.vue'
import Alert from '@/components/Alert.vue'

const pageDataStore = usePageDataStore()
const router = useRouter()

const idValue = ref()
const passwordValue = ref()

const onClickLogin = () => {
  router.push('/message')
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
    <div class="px-4">
      <div class="loginName">{{ CurrentLogin.name }}</div>
      <TextField label="ID" v-model="idValue" class="mb-6" />
      <TextField label="パスコード" v-model="passwordValue" class="mb-10" />
      <Alert
        class="mb-6"
        :isIcon="false"
        :description="`登録手順書の左上に記載されたお名前に間違いがないことをご確認ください。\n別の方の登録手順書はご利用できません。`"
        :isBgColor="true"
      />
      <ButtonContainer label="ログイン" class="w-100" @click="onClickLogin" />
    </div>
  </PageInner>
</template>

<style lang="scss" scoped>
.loginName {
  margin: 40px 0;
  text-align: center;
  @include font-title-large-2;
}
</style>
