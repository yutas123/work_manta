import CheckCardItem from '@/components/CheckCardItem.vue'

export default {
  title: 'CheckCard/CheckCardItem',
  component: CheckCardItem,
  tags: ['autodocs'],
}

export const Single = {
  args: {
    title: '設問タイトル',
    answer: 'あり',
  },
}

export const Multiple = {
  args: {
    title: '設問タイトル',
    answer: ['1', '2', '3', '4'],
  },
}

export const Text = {
  args: {
    title: '設問タイトル',
    answer:
      'ジョバンニも全く早く見たかったのです、と言おうとして、そっちを見あげてくつくつ笑いました。いや、商売ものをもらっちゃすみませんなその人は黙ってそれを受け取ってかすかにうなずきました。坂の下に大きな一つの車が何かの樽を二つにわかれました。そのまっ黒な野原のなかにめぐってあらわれるようになってはねあげられたねえ。落ちてから四十五分たちましたからジョバンニは思わずどきっとして、頭をやけに振りました。',
  },
}

export const temperature = {
  args: {
    title: '設問タイトル',
    answer: '36.5°C',
  },
}
