import SelectColor from '@/components/SelectColor.vue'

export default {
  title: 'SelectColor',
  component: SelectColor,
  tags: ['autodocs'],
  args: {
    color: '#EC79AC',
  },
}

export const Default = {}

export const Selected = {
  args: {
    selected: true,
  },
}
