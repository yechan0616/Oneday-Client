export const transactionKeys = {
  all: ['transactions'] as const,
  month: (month: string) => [...transactionKeys.all, 'month', month] as const,
  detail: (id: string) => [...transactionKeys.all, 'detail', id] as const,
}
