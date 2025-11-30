<script setup>
import ButtonContainer from '@/components/ButtonContainer.vue'
import PageInner from '@/components/PageInner.vue'
</script>

<template>
  <PageInner>
    <div class="d-flex flex-column align-center pa-8">
      <RouterLink to="/err/app">
        <ButtonContainer label="アプリエラー" />
      </RouterLink>
      <RouterLink to="/err/err">
        <ButtonContainer label="エラー" />
      </RouterLink>
      <RouterLink to="/err/signin">
        <ButtonContainer label="ログインエラー" />
      </RouterLink>
      <RouterLink to="/err/timeout">
        <ButtonContainer label="タイムアウト" />
      </RouterLink>
      <RouterLink to="/err/maintenance">
        <ButtonContainer label="メンテナンス" />
      </RouterLink></div
  ></PageInner>
</template>
