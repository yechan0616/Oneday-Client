import type { QueryClient } from '@tanstack/react-query'

import { transactionKeys } from './keys'

// Every money total depends on transactions.
const MONEY_ROOTS = [transactionKeys.all, ['home'], ['stats'], ['budgets']] as const

export const invalidateMoney = (queryClient: QueryClient) =>
  Promise.all(MONEY_ROOTS.map((queryKey) => queryClient.invalidateQueries({ queryKey })))
