import SectionTitle from '@/components/SectionTitle.vue'

export default {
  title: 'Title',
  component: SectionTitle,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: {
        type: 'select',
      },
      options: ['home', 'info', 'room'],
    },
  },
}

export const Home = {
  args: {
    type: 'home',
    title: '7月',
  },
}

export const Info = {
  args: {
    type: 'info',
    title: 'お知らせ履歴',
  },
}

export const Room = {
  args: {
    type: 'room',
    title: 'バレーボール部',
  },
}
