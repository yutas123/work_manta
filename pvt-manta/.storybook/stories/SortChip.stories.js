import SortChip from '@/components/SortChip.vue'

export default {
  title: 'Sort/SortChip',
  component: SortChip,
  tags: ['autodocs'],
  args: {
    label: 'label',
  },
}

export const Default = {}

export const Selected = {
  args: {
    modelValue: true,
  },
}
