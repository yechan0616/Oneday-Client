export const homeMessages = {
  spentToday: ' spent today',
  count: (count: number) => (count === 1 ? '1 transaction' : `${count} transactions`),
  noTransactions: 'No transactions yet',
  addTransaction: 'Add a transaction',
  viewAll: 'View all',
  thisMonth: 'This month',
  monthSpent: 'Spent',
  setBudget: 'Set a budget',
  budgetOf: (spent: string, amount: string) => `${spent} of ${amount}`,
  budgetProgress: (percent: number) => `${percent}% of budget used`,
  left: (amount: string) => `${amount} left`,
  over: (amount: string) => `${amount} over budget`,
}
