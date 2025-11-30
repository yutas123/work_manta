import MonthItem from '@/components/MonthItem.vue'

export default {
  title: 'MonthItem',
  component: MonthItem,
  tags: ['autodocs'],
  args: {
    month: 7,
  },
}

export const Default = {}

export const Selected = {
  args: {
    selected: true,
  },
}

export const CurrentMonth = {
  args: {
    year: 2024,
  },
}
