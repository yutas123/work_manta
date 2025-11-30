import AppHeader from '@/components/AppHeader.vue'

export default {
  title: 'Navigaton/Header',
  component: AppHeader,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: {
        type: 'select',
      },
      options: ['default', 'login', 'room', 'back', 'contact'],
    },
  },
}

export const Default = {
  args: {
    type: 'default',
  },
}

export const Login = {
  args: {
    type: 'login',
  },
}

export const Room = {
  args: {
    type: 'room',
  },
}

export const Back = {
  args: {
    type: 'back',
  },
}

export const Contact = {
  args: {
    type: 'contact',
  },
}
