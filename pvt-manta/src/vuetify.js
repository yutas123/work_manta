import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

import { ja } from 'vuetify/locale'

const vuetify = createVuetify({
  components,
  directives,
  display: {
    mobileBreakpoint: 'md',
    thresholds: {
      sm: 320,
      md: 768,
    },
  },
  theme: {
    themes: {
      light: {
        colors: {
          primary: '0072D3',
          primary50: 'F0F5FA',
          primary100: 'DCEBFA',
          secondary: 'E83881',
          secondary_mid: 'EC79AC',
          orange: 'EE7602',
          orange_mid: 'F6AB00',
          yellow: 'FFFF00',
          green: '6FB92B',
          white: 'FFFFFF',
          gray50: 'FCFCFC',
          gray100: 'F5F5F5',
          gray200: 'EEEEEE',
          gray300_disabled: 'E0E0E0',
          gray400: 'BDBDBD',
          gray500_placeholder: '9E9E9E',
          gray600: '757575',
          gray700_secondary: '616161',
          gray800: '424242',
          gray900_primary: '323232',
          success: '4D9900',
          success_bg: 'DAF0D3',
          attention: 'E10013',
          attention_bg: 'FCF0F1',
          line: '06C755',
        },
      },
    },
  },
  icons: {
    defaultSet: 'mdi',
  },
  locale: {
    locale: 'ja',
    messages: { ja },
  },
})

export default vuetify
