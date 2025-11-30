import TextField from '@/components/TextField.vue'

export default {
  title: 'Input/TextField',
  component: TextField,
  tags: ['autodocs'],
  args: {
    label: 'label',
    helperText: 'helperText',
  },
}

export const Default = {}

export const small = {
  args: {
    small: true,
  },
}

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
