export const budgetMessages = {
  suggestion: (amount: string) => `Set a ${amount} budget?`,
  suggestionReason: 'Based on your spending in recent months.',
  accept: 'Set budget',
  dismiss: 'Not now',
  problems: {
    BUDGET_SUGGESTION_UNAVAILABLE: 'This suggestion is no longer available.',
  } as Record<string, string>,
}
