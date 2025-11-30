import RequiredLabel from '@/components/RequiredLabel.vue'

export default {
  title: 'RequiredLabel',
  component: RequiredLabel,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: {
        type: 'select',
      },
      options: ['required', 'optional'],
    },
  },
}

export const Default = {}
export const Required = {
  args: {
    type: 'required',
  },
}
