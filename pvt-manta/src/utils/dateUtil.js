export const replaceDateDelimiter = date => {
  // 一部OS（iOS15等）でハイフン区切りの日付がinvalid Dateになるのを回避
  return date.replace(/-/g, '/')
}
