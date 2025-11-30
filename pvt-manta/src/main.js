import { createApp } from 'vue'
import { createPinia } from 'pinia'

import piniaPluginPersistedState from 'pinia-plugin-persistedstate'
import '@mdi/font/css/materialdesignicons.css'

import App from './App.vue'
import router from './router'

import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'

import vuetify from './vuetify'

import '@fontsource/noto-sans-jp/400.css'
import '@fontsource/noto-sans-jp/700.css'

const app = createApp(App)
const pinia = createPinia()

pinia.use(piniaPluginPersistedState)

app.use(pinia)
app.use(router)
app.use(vuetify)

app.mount('#app')
