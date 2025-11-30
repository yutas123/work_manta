import RadioButton from '@/components/RadioButton.vue'

export default {
  title: 'Input/RadioButton',
  component: RadioButton,
  tags: ['autodocs'],
  args: {
    label: 'label',
    value: 'value',
  },
}

export const Default = {}

export const Disabled = {
  args: {
    isDisabled: true,
  },
}
