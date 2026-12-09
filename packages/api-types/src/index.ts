import type { components } from './schema'

type Schemas = components['schemas']

export type User = Schemas['UserResponse']
export type UserSession = Schemas['SessionResponse']
export type AppleSignInRequest = Schemas['AppleSignInRequest']
export type DevSignInRequest = Schemas['DevSignInRequest']
export type UpdateMeRequest = Schemas['UpdateMeRequest']

export type Category = Schemas['CategoryResponse']
export type CategoryType = Category['type']

export type Transaction = Schemas['TransactionResponse']
export type TransactionCategory = Schemas['TransactionCategory']
export type TransactionPage = Schemas['PageResponseTransactionResponse']
export type WriteTransactionRequest = Schemas['WriteTransactionRequest']

export type CreateCategoryRequest = Schemas['CreateCategoryRequest']
export type UpdateCategoryRequest = Schemas['UpdateCategoryRequest']

export type Subscription = Schemas['SubscriptionResponse']
export type BillingCycle = Subscription['cycle']
export type WriteSubscriptionRequest = Schemas['WriteSubscriptionRequest']
export type SubscriptionPayment = Schemas['SubscriptionPaymentResponse']
export type SubscriptionSummary = Schemas['SubscriptionSummaryResponse']

export type Budget = Schemas['BudgetResponse']
export type BudgetSuggestion = Schemas['BudgetSuggestionResponse']

export type MonthStats = Schemas['MonthStatsResponse']
export type YearStats = Schemas['YearStatsResponse']

export type Home = Schemas['HomeResponse']
export type HomeBudget = Schemas['Budget']
export type HomeSuggestion = Schemas['Suggestion']

export type Problem = {
  type?: string
  title?: string
  status: number
  detail?: string
  instance?: string
  code: string
  timestamp?: string
  errors?: { field: string; reason: string }[]
}

export type { components, paths } from './schema'
