export const budgetKeys = {
  all: ['budgets'] as const,
  month: (month: string) => [...budgetKeys.all, month] as const,
  suggestion: (month: string) => [...budgetKeys.all, month, 'suggestion'] as const,
}
