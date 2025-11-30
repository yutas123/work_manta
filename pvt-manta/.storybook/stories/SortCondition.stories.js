import SortCondition from '@/components/SortCondition.vue'

export default {
  title: 'Sort/SortCondition',
  component: SortCondition,
  tags: ['autodocs'],
  args: {
    label: 'label',
  },
}

export const Default = {}

export const Selected = {
  args: {
    label: 'selected',
    filterFlg: true,
  },
}
