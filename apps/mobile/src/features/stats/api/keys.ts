export const statsKeys = {
  all: ['stats'] as const,
  month: (month: string) => [...statsKeys.all, 'month', month] as const,
  year: (year: string) => [...statsKeys.all, 'year', year] as const,
}
