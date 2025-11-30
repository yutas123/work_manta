<script setup>
import ButtonContainer from '@/components/ButtonContainer.vue'
import PageInner from '@/components/PageInner.vue'
</script>

<template>
  <PageInner>
    <div class="d-flex flex-column align-center pa-8">
      <RouterLink to="/add-mail">
        <ButtonContainer label="メールアドレスの登録" />
      </RouterLink>
      <RouterLink to="/add-mail/check">
        <ButtonContainer label="メールアドレス/パスコードの確認" />
      </RouterLink>
      <RouterLink to="/add-mail/input">
        <ButtonContainer label="メールアドレス/パスコードの入力" />
      </RouterLink>
      <RouterLink to="/add-line">
        <ButtonContainer label="LINEの登録" />
      </RouterLink>
      <RouterLink to="/add-line/check">
        <ButtonContainer label="LINE/認証コードの確認" />
      </RouterLink>
      <RouterLink to="/add-line/input">
        <ButtonContainer label="LINE/認証コードの入力" />
      </RouterLink>
      <RouterLink to="/add-app">
        <ButtonContainer label="アプリの登録" />
      </RouterLink>
      <RouterLink to="/add-app/check">
        <ButtonContainer label="アプリ/認証コードの確認" />
      </RouterLink>
      <RouterLink to="/add-app/input">
        <ButtonContainer label="アプリ/認証コードの入力" />
      </RouterLink>
    </div>
  </PageInner>
</template>
