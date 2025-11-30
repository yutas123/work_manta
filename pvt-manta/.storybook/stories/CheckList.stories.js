import CheckList from '@/components/CheckList.vue'

export default {
  title: 'CheckList/CheckList',
  component: CheckList,
  tags: ['autodocs'],
}

export const Default = {
  args: {
    items: [
      {
        isSingleSelect: false,
        title: '設問タイトル',
        items: [
          {
            label: 'ラベル1',
            value: '1',
          },
          {
            label: 'ラベル2',
            value: '2',
          },
          {
            label: 'ラベル3',
            value: '3',
          },
        ],
        isRequiredMark: false,
        isDisabled: false,
      },
      {
        isSingleSelect: true,
        title: '設問タイトル',
        items: [
          {
            label: 'ラベル1',
            value: '1',
          },
          {
            label: 'ラベル2',
            value: '2',
          },
          {
            label: 'ラベル3',
            value: '3',
          },
        ],
        isRequiredMark: true,
        isDisabled: true,
      },
    ],
  },
}
