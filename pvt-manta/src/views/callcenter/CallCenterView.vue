<script setup>
import PageInner from '@/components/PageInner.vue'
import { usePageDataStore } from '@/store'
import { onMounted } from 'vue'

// ダミーJSON
import callCenter from '@/assets/json/callCenter.json'
import IconContainer from '@/components/IconContainer.vue'
import ButtonContainer from '@/components/ButtonContainer.vue'

onMounted(() => {
  usePageDataStore().update({
    pageTitle: 'コールセンター',
  })
})
</script>

<template>
  <PageInner>
    <div class="pa-4">
      <div class="office-hours">
        <span class="office-hours__title">受付時間</span>
        <p class="office-hours__group">
          <span class="office-hours__head">平日（月〜金）</span>
          <span class="office-hours__term">
            {{ callCenter.officeHours.weekday.start }}〜{{ callCenter.officeHours.weekday.end }}
          </span>
        </p>
        <p class="office-hours__group">
          <span class="office-hours__head">土・日・祝祭日</span>
          <span class="office-hours__term">
            {{ callCenter.officeHours.holiday.start }}〜{{ callCenter.officeHours.holiday.end }}
          </span>
        </p>
      </div>
    </div>
    <div class="pa-4">
      <p class="attention">
        <span>ご利用前に必ず</span>
        <a class="attention__link" :href="`javascript:OpenAnotherBrowser('${callCenter.termsUrl}')`">
          <span>利用規約</span>
          <IconContainer type="openInNew" size="16" />
        </a>
        <span>をご確認ください</span>
      </p>
      <a class="tel-button" :href="`javascript:OpenAnotherBrowser('${callCenter.tel}')`">
        <ButtonContainer label="コールセンター呼出" class="w-100" />
      </a>
      <p class="tel-number">{{ callCenter.tel }}</p>
    </div>
  </PageInner>
</template>

<style lang="scss" scoped>
.office-hours {
  display: grid;
  gap: 16px 0;
  padding: 16px 20px;
  border-radius: 8px;
  background-color: $color-gray-100;
  color: $color-gray-900-primary;
  .office-hours__title {
    @include font-body-medium-2;
  }
  .office-hours__group {
    display: flex;
    align-items: center;
    gap: 0 16px;
    .office-hours__head {
      @include font-body-small-2;
      color: $color-gray-700-secondary;
    }
    .office-hours__term {
      @include font-title-small;
    }
  }
}
.attention {
  display: flex;
  justify-content: center;
  @include font-body-small;
  color: $color-gray-900-primary;
  .attention__link {
    display: flex;
    align-items: center;
    @include font-body-small-2;
    color: $color-primary;
    border-bottom: 1px solid $color-primary;
  }
}
.tel-button {
  display: block;
  margin-top: 16px;
  @include tb {
    display: none;
  }
}
.tel-number {
  display: none;
  margin-top: 16px;
  text-align: center;
  @include font-headline-small-2;
  @include tb {
    display: block;
  }
}
</style>
