export const subscriptionKeys = {
  all: ['subscriptions'] as const,
  list: () => [...subscriptionKeys.all, 'list'] as const,
  detail: (id: string) => [...subscriptionKeys.all, 'detail', id] as const,
  summary: (month: string) => [...subscriptionKeys.all, 'summary', month] as const,
  payments: (month: string) => [...subscriptionKeys.all, 'payments', month] as const,
}
