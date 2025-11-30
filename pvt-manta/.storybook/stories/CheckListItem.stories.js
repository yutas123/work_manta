import CheckListItem from '@/components/CheckListItem.vue'

export default {
  title: 'CheckList/CheckListItem',
  component: CheckListItem,
  tags: ['autodocs'],
}

export const Single = {
  args: {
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
    isRequiredMark: false,
    isDisabled: false,
  },
}

export const Multiple = {
  args: {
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
    isRequiredMark: true,
    isDisabled: false,
  },
}
