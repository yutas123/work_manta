import CheckCard from '@/components/CheckCard.vue'

export default {
  title: 'CheckCard/CheckCard',
  component: CheckCard,
  tags: ['autodocs'],
  argTypes: {
    status: {
      control: {
        type: 'select',
      },
      options: ['active', 'expired', 'confirmed'],
    },
  },
  args: {
    questions: [
      {
        title: '設問タイトル',
        answers: 'あり',
      },
      {
        title: '設問タイトル',
        answers: ['1', '2', '3', '4'],
      },
      {
        title: '設問タイトル',
        answers:
          'ジョバンニも全く早く見たかったのです、と言おうとして、そっちを見あげてくつくつ笑いました。いや、商売ものをもらっちゃすみませんなその人は黙ってそれを受け取ってかすかにうなずきました。坂の下に大きな一つの車が何かの樽を二つにわかれました。そのまっ黒な野原のなかにめぐってあらわれるようになってはねあげられたねえ。落ちてから四十五分たちましたからジョバンニは思わずどきっとして、頭をやけに振りました。',
      },
      {
        title: '設問タイトル',
        answers: '36.5°C',
      },
    ],
  },
}

export const Edit = {
  args: {
    status: 'active',
  },
}

export const Expired = {
  args: {
    title: '内容',
    status: 'expired',
  },
}

export const Confirmed = {
  args: {
    title: '内容',
    status: 'confirmed',
  },
}
