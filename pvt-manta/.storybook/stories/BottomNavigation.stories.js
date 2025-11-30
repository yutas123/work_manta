import BottomNavigation from '@/components/BottomNavigation.vue'

export default {
  title: 'Navigaton/Nav',
  component: BottomNavigation,
  tags: ['autodocs'],
  args: {
    home: {
      isUse: true,
      isCheck: false,
    },
    healthCheck: {
      isUse: true,
      isCheck: false,
    },
    contact: {
      isUse: true,
      isCheck: false,
    },
    room: {
      isUse: true,
      isCheck: false,
    },
  },
}

export const Default = {}
