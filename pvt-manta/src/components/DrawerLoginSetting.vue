<script setup>
import IconContainer from './IconContainer.vue'

const model = defineModel()
</script>
<template>
  <div class="loginSetting">
    <v-expansion-panels elevation="0">
      <v-expansion-panel>
        <v-expansion-panel-title class="px-4 py-3">
          <span class="loginSetting__title">かんたんログイン設定</span>
          <template v-slot:actions>
            <IconContainer type="arrowBottom" size="24" color="gray500_placeholder"></IconContainer>
          </template>
        </v-expansion-panel-title>
        <v-expansion-panel-text>
          <div class="loginSetting__body">
            <div class="switch">
              <span class="switch__label">ログイン情報を保持する</span>
              <v-switch hide-details color="primary" density="compact" v-model="model"></v-switch>
            </div>
            <span>次回から自動でログインできるようになります。</span>
          </div>
        </v-expansion-panel-text>
      </v-expansion-panel>
    </v-expansion-panels>
  </div>
</template>
<style lang="scss" scoped>
.loginSetting {
  padding-bottom: 16px;
  border-bottom: 1px solid $color-gray-300-disabled;
  color: $color-gray-800;
  &__title {
    @include font-body-small;
  }
  &__body {
    @include font-body-small;
    margin: 0 -8px 0;
    .switch {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-right: 12px;
    }
  }
}
</style>
