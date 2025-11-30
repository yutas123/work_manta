<script setup>
const props = defineProps({
  color: {
    type: String,
    required: true,
  },
  selected: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <div class="selectColor" :class="{ selected: props.selected }">
    <div class="selectColor__circle">
      <div class="selectColor__inner" :style="{ backgroundColor: props.color }"></div>
    </div>
    <div class="selectColor__label">選択中</div>
  </div>
</template>

<style lang="scss" scoped>
.selectColor {
  display: grid;
  justify-items: center;
  position: relative;
  width: 48px;
  height: 56px;
  &__circle {
    width: 48px;
    height: 48px;
    padding: 2px;
    border-radius: 100%;
    border: 2px solid transparent;
    .selected & {
      border-color: $color-primary;
    }
  }
  &__inner {
    width: 40px;
    height: 40px;
    border-radius: 100%;
  }
  &__label {
    display: none;
    width: 48px;
    height: 16px;
    box-sizing: content-box;
    border-radius: 100px;
    background-color: $color-primary;
    color: $color-white;
    font-size: 11px;
    line-height: 16px;
    font-weight: $font-weight-bold;
    text-align: center;
    border: 2px solid $color-white;
    position: absolute;
    bottom: 0;
    .selected & {
      display: inline-block;
    }
  }
}
</style>
