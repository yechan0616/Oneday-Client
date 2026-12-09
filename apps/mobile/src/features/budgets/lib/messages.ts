export const budgetMessages = {
  title: 'Budget',
  suggestion: (amount: string) => `Set a ${amount} budget?`,
  suggestionReason: 'Based on your spending in recent months.',
  accept: 'Set budget',
  dismiss: 'Not now',
  amount: (month: string) => `Budget for ${month}`,
  amountPlaceholder: '₩0',
  save: 'Save Budget',
  remove: 'Remove Budget',
  removeConfirm: 'Remove this month’s budget?',
  spent: (spent: string, amount: string) => `${spent} of ${amount}`,
  noBudget: 'No budget for this month.',
  progress: (percent: number) => `${percent}% of budget used`,
  problems: {
    BUDGET_SUGGESTION_UNAVAILABLE: 'This suggestion is no longer available.',
  } as Record<string, string>,
}
