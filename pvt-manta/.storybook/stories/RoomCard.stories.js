import RoomCard from '@/components/RoomCard.vue'

export default {
  title: 'RoomCard',
  component: RoomCard,
  tags: ['autodocs'],
  argTypes: {
    date: {
      control: {
        type: 'text',
      },
    },
  },
  args: {
    userName: '石田太郎',
    userColor: '#E4BB61',
    text: '明日いよいよ大会ですね。細いスケジュールなどみなさん大丈夫でしょうか？',
    date: '2024/6/16(月) 10:02',
  },
}

export const Thread = {
  args: {
    isThread: true,
  },
}

export const Comment = {}
