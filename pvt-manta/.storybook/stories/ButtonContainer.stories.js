import ButtonContainer from '@/components/ButtonContainer.vue'

export default {
  title: 'Button',
  component: ButtonContainer,
  tags: ['autodocs'],
  args: {
    label: 'Label',
  },
  argTypes: {
    type: {
      type: 'select',
      options: ['elevated', 'outlined', 'text'],
    },
    size: {
      type: 'select',
      options: ['small', 'large'],
    },
  },
}

export const Elevated = {
  args: {},
}

export const ElevatedSmall = {
  args: {
    size: 'small',
  },
}

export const ElevatedAttention = {
  args: {
    color: 'attention',
  },
}

export const Outlined = {
  args: {
    type: 'outlined',
  },
}

export const OutlinedSmall = {
  args: {
    type: 'outlined',
    size: 'small',
  },
}

export const OutlinedAttention = {
  args: {
    type: 'outlined',
    color: 'attention',
  },
}

export const Text = {
  args: {
    type: 'text',
  },
}

export const TextSmall = {
  args: {
    type: 'text',
    size: 'small',
  },
}

export const TextAttention = {
  args: {
    type: 'text',
    color: 'attention',
  },
}

export const Disabled = {
  args: {
    isDisabled: true,
  },
}
