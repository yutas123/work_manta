import StudentNav from '@/components/StudentNav.vue'

export default {
  title: 'StudentNav',
  component: StudentNav,
  tags: ['autodocs'],
}

export const Default = {
  args: {
    userColor: '#EC79AC',
    userName: '小比類巻さくら',
    school: 'さくらヶ丘小学校',
    hasBadge: false,
    count: 0,
  },
}

export const SettingButton = {
  args: {
    userColor: '#EC79AC',
    userName: '小比類巻さくら',
    school: 'さくらヶ丘小学校',
    hasBadge: true,
    count: 10,
    showSettingButton: true,
  },
}

export const HasNickName = {
  args: {
    userColor: '#EC79AC',
    userName: '小比類巻さくら',
    nickName: 'さくら',
    school: 'さくらヶ丘小学校',
    hasBadge: true,
    count: 10,
    showSettingButton: true,
  },
}

export const All = {
  args: {
    userColor: '#EC79AC',
    userName: '小比類巻さくら',
    school: 'さくらヶ丘小学校',
    hasBadge: true,
    count: 0,
    isAll: true,
  },
}
