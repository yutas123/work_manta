import CalendarMonthItem from '@/components/CalendarMonthItem.vue'

export default {
  title: 'CalendarMonthItem',
  component: CalendarMonthItem,
  tags: ['autodocs'],
  argTypes: {
    month: {
      control: {
        type: 'text',
        default: "7"
      },
    },
  },
  args: {
    month: "7"
  },
}

export const Default = {
  args: {
    isNowButtonDisabled: false,
  },
}

export const Disable = {
  args: {
    isNowButtonDisabled: true,
  },
}

