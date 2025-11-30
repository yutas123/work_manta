import NewsList from '@/components/NewsList.vue'

export default {
  title: 'NewsList',
  component: NewsList,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: {
        type: 'select',
      },
      options: [0, 1, 2],
    },
  },
  args: {
    name: '小比類巻 光一郎',
    title: '学校連絡タイトル',
    type: 0,
    body: {
      text: '学級通信がアップされました。１年生は初のテスト週間ですが準備はできていますか？是非ご確認ください。',
      isLimit: '2024/11/30 11:00',
      file: ['学級通信8月号'],
    },
    isCheck: false,
    isOpen: false,
    isLike: false,
    isAnswer: false,
    date: '2024/06/16 10:02',
    isShowName: true,
  },
}

export const Normal = {}
export const NormalOpened = {
  args: {
    isOpen: true,
  },
}
export const NormalChecked = {
  args: {
    isChecked: true,
  },
}

export const Questionnaire = {
  args: {
    type: 1,
  },
}
export const QuestionnaireChecked = {
  args: {
    type: 1,
    isCheck: true,
  },
}
export const QuestionnaireAnswered = {
  args: {
    type: 1,
    isCheck: true,
    isAnswer: true,
  },
}
