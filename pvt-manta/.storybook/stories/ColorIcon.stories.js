import ColorIcon from '@/components/ColorIcon.vue'

export default {
  title: 'Eyecatch/ColorIcon',
  component: ColorIcon,
  tags: ['autodocs'],
  argTypes: {
    color: {
      control: {
        type: 'color',
      },
    },
    size: {
      control: {
        type: 'number',
      },
    },
  },
}

export const Default = {}

export const HasLogo = {
  args: {
    hasLogo: true,
  },
}

export const small = {
  args: {
    size: 12,
  },
}
