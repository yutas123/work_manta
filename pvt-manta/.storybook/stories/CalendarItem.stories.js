import CalendarItem from '@/components/CalendarItem.vue'

export default {
  title: 'CalendarItem',
  component: CalendarItem,
  tags: ['autodocs'],
  argTypes: {
    date: {
      control: {
        type: 'text',
      },
    },
  },
  args: {
    date: '23',
    day: '火',
  },
}

export const HealthCheck = {
  args: {
    isHealthCheck: true,
    isCheck: false,
  },
}

export const Registered = {
  args: {
    isHealthCheck: true,
    registered: true,
    isCheck: false,
  },
}

export const Checked = {
  args: {
    isHealthCheck: true,
    registered: true,
    isCheck: true,
  },
}

export const Contact = {
  args: {
    contactItems: [
      {
        text: '欠席',
        isCheck: true,
        isReply: false,
      },
      {
        text: 'バス利用',
        isCheck: true,
        isReply: true,
      },
    ],
    isCheck: false,
  },
}
