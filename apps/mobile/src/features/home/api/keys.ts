export const homeKeys = {
  all: ['home'] as const,
  today: (day: string) => [...homeKeys.all, 'today', day] as const,
}
