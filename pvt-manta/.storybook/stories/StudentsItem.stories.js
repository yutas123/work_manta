import StudentsItem from '@/components/StudentsItem.vue'

export default {
  title: 'StudentsItem',
  component: StudentsItem,
  tags: ['autodocs'],
  args: {
    name: '小比類巻 光一郎',
  },
}

export const Default = {}

export const Selected = {
  args: {
    selected: true,
  },
}

export const Count = {
  args: {
    count: 10,
  },
}

export const Disabled = {
  args: {
    disabled: true,
  },
}
