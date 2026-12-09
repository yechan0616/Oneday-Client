const won = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })

export const MIN_AMOUNT = 1
export const MAX_AMOUNT = 1_000_000_000

export const formatWon = (amount: number) => `₩${won.format(amount)}`

// Balances can go below zero; the sign goes before the currency symbol.
export const formatBalance = (amount: number) =>
  amount < 0 ? `-${formatWon(-amount)}` : formatWon(amount)

export const formatAmountInput = (amount: number | null) =>
  amount === null ? '' : won.format(amount)

export const parseWon = (input: string) => {
  const digits = input.replace(/\D/g, '')
  return digits === '' ? null : Number(digits)
}

export const isValidAmount = (amount: number | null): amount is number =>
  amount !== null && amount >= MIN_AMOUNT && amount <= MAX_AMOUNT
