import TextBox from '@/components/TextBox.vue'

export default {
  title: 'Input/TextBox',
  component: TextBox,
  tags: ['autodocs'],
  args: {
    label: 'label',
    helperText: 'helperText',
    rows: 5
  },
}

export const Default = {}

export const Required = {
  args: {
    requiredMark: true,
  },
}

export const disabled = {
  args: {
    requiredMark: true,
    disabled: true,
  },
}
