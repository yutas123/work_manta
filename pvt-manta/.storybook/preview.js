import { setup } from '@storybook/vue3'
import vuetify from '../src/vuetify'
import { withVuetifyTheme } from './withVuetifyTheme.decorator'
import { vueRouter } from 'storybook-vue3-router'

setup(app => {
  if (app) {
    app.use(vuetify)
  }
})

/** @type { import('@storybook/vue3').Preview } */
const preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
}

export default preview

export const decorators = [vueRouter(), withVuetifyTheme]
