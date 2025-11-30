import CommonDialog from '@/components/CommonDialog.vue'
import ButtonContainer from '@/components/ButtonContainer.vue'

export default {
  title: 'CommonDialog',
  component: CommonDialog,
  tags: ['autodocs'],
  args: {
    title: 'ダイアログタイトル',
  },
  render: args => ({
    components: { CommonDialog, ButtonContainer },
    setup() {
      return { args }
    },
    template: `
      <CommonDialog v-bind="args">
        <div class="pa-4">ダイアログの中身です。</div>
        <div class="pa-4 d-flex">
          <ButtonContainer type="outlined" label="いいえ" class="flex-1-1-100 mr-4" />
          <ButtonContainer type="outlined" label="はい" class="flex-1-1-100" />
        </div>
      </CommonDialog>
    `,
  }),
}

export const Default = {
  args: {
    modelValue: false,
  },
}
