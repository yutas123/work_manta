import SelectBox from '@/components/SelectBox.vue'

export default {
  title: 'Input/SelectBox',
  component: SelectBox,
  tags: ['autodocs'],
  argTypes: {
    density: {
      control: {
        type: 'select',
      },
      options: ['default', 'compact'],
    },
  },
  args: {
    items: ['選択肢1', '選択肢2', '選択肢3', '選択肢4', '選択肢5'],
    label: 'label',
    placeholder: 'placeholder',
  },
}

export const Default = {}

export const Required = {
  args: {
    requiredMark: true,
  },
}
