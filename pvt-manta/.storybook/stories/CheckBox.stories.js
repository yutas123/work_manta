import CheckBox from '@/components/CheckBox.vue'

export default {
  title: 'Input/CheckBox',
  component: CheckBox,
  tags: ['autodocs'],
  args: {
    label: 'label',
    value: 'value',
  },
}

export const Default = {
  args: {
    modelValue: [],
  },
}

export const Disabled = {
  args: {
    isDisabled: true,
  },
}
