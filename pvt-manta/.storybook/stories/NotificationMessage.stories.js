import NotificationMessage from '@/components/NotificationMessage.vue'

export default {
  title: 'Message',
  component: NotificationMessage,
  tags: ['autodocs'],
}

export const Default = {
  args: {
    title: 'システム側からのお知らせ',
    text: '7月30日（火）夜間サーバメンテナンスのお知らせ',
    modelValue: true,
  },
}
