import { defineStore } from 'pinia'

export const usePageDataStore = defineStore('pageData', {
  state: () => ({
    pageTitle: 'ホーム',
    headerType: 'default',
    isShowBottomNav: true,
    isShowHeader: true,
  }),
  actions: {
    update(data) {
      this.$patch({
        pageTitle: data.pageTitle ?? '',
        headerType: data.headerType ?? 'default',
        isShowBottomNav: data.isShowBottomNav ?? true,
        isShowHeader: data.isShowHeader ?? true,
      })
    },
  },
})
