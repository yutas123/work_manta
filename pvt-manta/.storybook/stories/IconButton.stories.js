import IconButton from '@/components/IconButton.vue'
import { ICON_TYPES } from '@/components/IconContainer.vue'

export default {
  title: 'IconButton',
  component: IconButton,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: { type: 'select' },
      options: ICON_TYPES,
    },
  },
}

export const Default = {
  args: {
    type: 'add',
    iconSize: '50',
    size: '50',
  },
}
