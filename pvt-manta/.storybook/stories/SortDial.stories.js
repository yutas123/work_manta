import SortDial from '@/components/SortDial.vue'

export default {
  title: 'Sort/SortDial',
  component: SortDial,
  tags: ['autodocs'],
}

export const Default = {
  args: {
    sortItems: [
      {
        label: 'メッセージ',
        value: 1,
      },
      {
        label: 'アンケート',
        value: 2,
      },
      {
        label: '安否確認',
        value: 3,
      },
    ],
  },
}
