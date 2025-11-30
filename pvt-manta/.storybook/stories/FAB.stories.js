import FloatingActionButton from '@/components/FloatingActionButton.vue'

export default {
  title: 'FloatingActionButton',
  component: FloatingActionButton,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: {
        type: 'select',
      },
      options: ['add', 'top', 'health', 'contact'],
    },
  },
}

export const Add = {
  args: {
    type: 'add',
  },
}

export const Top = {
  args: {
    type: 'top',
  },
}

export const Health = {
  args: {
    type: 'health',
  },
}

export const Contact = {
  args: {
    type: 'contact',
  },
}
