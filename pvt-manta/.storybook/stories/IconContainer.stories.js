import IconContainer, { ICON_TYPES } from '@/components/IconContainer.vue'

export default {
  title: 'Icon',
  component: IconContainer,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: {
        type: 'select',
      },
      options: ICON_TYPES,
    },
  },
}

export const Default = {
  args: {
    type: 'add',
    size: 100,
    color: 'primary',
  },
}
