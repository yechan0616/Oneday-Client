import { ApiError } from 'shared/api/client'

export const messages = {
  appName: 'Oneday',
  tabs: {
    today: 'Today',
    timeline: 'Timeline',
    add: 'New transaction',
  },
  common: {
    retry: 'Try again',
    cancel: 'Cancel',
    save: 'Save',
    done: 'Done',
    delete: 'Delete',
    settings: 'Settings',
  },
  problem: {
    NETWORK_ERROR: "Can't reach the server. Check your connection.",
    INTERNAL_ERROR: 'Something went wrong. Try again in a moment.',
    INVALID_INPUT: 'Check what you entered.',
    UNAUTHORIZED: 'Sign in again.',
    FORBIDDEN: "You don't have access.",
    RESOURCE_NOT_FOUND: "Couldn't find it.",
  } as Record<string, string>,
} as const

// Keys match the server's DefaultCategories.
export const categoryNames: Record<string, string> = {
  food: 'Food',
  coffee: 'Coffee',
  convenience_store: 'Convenience Store',
  transport: 'Transport',
  housing: 'Housing',
  phone_internet: 'Phone & Internet',
  shopping: 'Shopping',
  household: 'Household',
  subscriptions: 'Subscriptions',
  health: 'Health',
  education: 'Education',
  leisure: 'Leisure',
  other_expense: 'Other',
  salary: 'Salary',
  side_income: 'Side Income',
  investment: 'Investment',
  refund: 'Refund',
  allowance: 'Allowance',
  other_income: 'Other',
}

const FALLBACK_PROBLEM = 'Something went wrong. Try again in a moment.'

export const problemMessage = (code: string, domain: Record<string, string> = {}) =>
  domain[code] ?? messages.problem[code] ?? FALLBACK_PROBLEM

export const errorCode = (error: unknown) =>
  error instanceof ApiError ? error.code : 'INTERNAL_ERROR'

export const errorMessage = (error: unknown, domain?: Record<string, string>) =>
  problemMessage(errorCode(error), domain)
