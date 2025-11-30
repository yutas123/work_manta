<script setup>
const props = defineProps({
  link: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <button :onclick="`OpenAnotherBrowser(${props.link})`">
    <img src="https://scdn.line-apps.com/n/line_add_friends/btn/ja.png" alt="友だち追加" class="w-100" />
  </button>
</template>
