<script setup>
import ButtonContainer from '@/components/ButtonContainer.vue'
import PageInner from '@/components/PageInner.vue'
</script>

<template>
  <PageInner>
    <div class="d-flex flex-column align-center pa-8">
      <RouterLink to="/general/splash">
        <ButtonContainer label="スプラッシュ" />
      </RouterLink>
      <RouterLink to="/general/loading-in">
        <ButtonContainer label="ローディング（ログイン中）" />
      </RouterLink>
      <RouterLink to="/general/loading-after">
        <ButtonContainer label="ローディング（ログイン後）" />
      </RouterLink>
      <RouterLink to="/general/address-remove">
        <ButtonContainer label="連絡先削除" />
      </RouterLink>
      <RouterLink to="/general/privacy">
        <ButtonContainer label="個人情報の取り扱いについて" />
      </RouterLink>
      <RouterLink to="/general/relationship">
        <ButtonContainer label="続柄選択" />
      </RouterLink>
      <RouterLink to="/general/terms">
        <ButtonContainer label="利用規約" />
      </RouterLink>
    </div>
  </PageInner>
</template>
