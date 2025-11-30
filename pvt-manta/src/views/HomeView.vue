<script setup>
import ButtonContainer from '@/components/ButtonContainer.vue'
</script>

<template>
  <div class="text-center pa-8">
    <RouterLink to="/message">
      <ButtonContainer label="ホーム" />
    </RouterLink>
    <RouterLink to="/room">
      <ButtonContainer label="ルーム" />
    </RouterLink>
    <RouterLink to="/add-contact">
      <ButtonContainer label="連絡先の追加" />
    </RouterLink>
    <RouterLink to="/mypage">
      <ButtonContainer label="マイページ" />
    </RouterLink>
    <RouterLink to="/general">
      <ButtonContainer label="汎用画面" />
    </RouterLink>
    <RouterLink to="/err">
      <ButtonContainer label="エラー" />
    </RouterLink>
  </div>
</template>
