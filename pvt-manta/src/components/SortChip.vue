<script setup>
const props = defineProps({
  label: {
    type: String,
    required: true,
  },
})
const model = defineModel()
const statusChange = () => {
  model.value = !model.value
}
</script>

<template>
  <v-chip
    class="custom-chip sp-hover-none border-sm font-weight-bold"
    @click="statusChange"
    :color="model ? 'primary' : 'white'"
    :variant="model ? 'flat' : 'elevated'"
    size="large"
    :ripple="model ? { class: 'text-white' } : { class: 'text-primary' }"
  >
    <span class="chipLabel"> {{ props.label }}</span>
  </v-chip>
</template>

<style lang="scss" scoped>
.chipLabel {
  @include font-label-large-2;
}
</style>

<style lang="scss">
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
