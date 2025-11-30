import HeatlhCheckItem from '@/components/HealthCheckItem.vue'

export default {
  title: 'HealthCheckItem',
  component: HeatlhCheckItem,
  tags: ['autodocs'],
}

export const RADIO = {
  args: {
    pattern: 0,
    hasFreearea: true,
    choices: [
      {
        label: '選択肢1',
        value: '1',
      },
      {
        label: '選択肢1',
        value: '2',
      },
    ],
    done: {
      value: [],
      freearea: '自由記述欄の入力文字列',
    },
    title: 'ラジオボタン',
    isRequiredMark: true,
    answer: {
      value: [],
      freearea: null,
    },
  },
}

export const CHECKBOX = {
  args: {
    pattern: 1,
    hasFreearea: true,
    choices: [
      {
        label: '選択肢1',
        value: '1',
      },
      {
        label: '選択肢1',
        value: '2',
      },
    ],
    done: {
      value: [],
      freearea: '自由記述欄の入力文字列',
    },
    title: 'チェックボックス',
    isRequiredMark: true,
    answer: {
      value: [],
      freearea: null,
    },
  },
}

export const FREE_TEXT = {
  args: {
    pattern: 2,
    hasFreearea: false,
    choices: [],
    done: {
      value: [],
      freearea: '',
    },
    title: '自由記述',
    isRequiredMark: true,
    answer: {
      value: [],
      freearea: null,
    },
  },
}

export const BODY_TEMPERATURE = {
  args: {
    pattern: 3,
    hasFreearea: false,
    choices: [
      {
        label: '35.5度',
        value: '35.5',
      },
      {
        label: '35.6度',
        value: '35.6',
      },
      {
        label: '35.7度',
        value: '35.7',
      },
      {
        label: '35.8度',
        value: '35.8',
      },
      {
        label: '35.9度',
        value: '35.9',
      },
      {
        label: '36.0度',
        value: '36.0',
      },
      {
        label: '36.1度',
        value: '36.1',
      },
    ],
    done: {
      value: [],
      freearea: '',
    },
    title: '体温',
    isRequiredMark: true,
    answer: {
      value: [],
      freearea: null,
    },
  },
}
