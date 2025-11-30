<script setup>
import IconContainer from './IconContainer.vue'

const props = defineProps({
  label: {
    type: String,
  },
  filterFlg: {
    type: Boolean,
  },
})
</script>

<template>
  <v-chip
    class="custom-chip sp-hover-none border-sm font-weight-bold"
    :color="props.filterFlg ? 'primary' : 'white'"
    :variant="props.filterFlg ? 'flat' : 'elevated'"
    size="large"
    :ripple="props.filterFlg ? { class: 'text-white' } : { class: 'text-primary' }"
  >
    <span class="chipLabel"> {{ props.label }}</span>
    <template v-slot:append>
      <IconContainer class="ml-2" v-if="props.filterFlg" type="close" color="white" size="16px" />
      <IconContainer class="ml-2" v-else type="arrowClosed" color="gray700_secondary" size="16px" />
    </template>
  </v-chip>
</template>

<style lang="scss" scoped>
.chipLabel {
  @include font-label-large-2;
}
</style>

<style lang="scss">
.custom-chip:not(.bg-primary)[aria-expanded='true'] {
  background-color: #d6e8f8 !important;

  .v-chip__overlay {
    display: none;
  }
}

.custom-chip.bg-primary:hover {
  background-color: #0069c2 !important;

  .v-chip__overlay {
    display: none;
  }
}

@media (hover: none) {
  .sp-hover-none .custom-chip:hover {
    background-color: transparent !important;
  }

  .sp-hover-none .v-chip__overlay {
    background-color: transparent !important;
  }
}

@media (hover: hover) {
  .custom-chip:hover:not(.bg-primary) {
    background-color: #ebf4fc !important;
  }
}
</style>
