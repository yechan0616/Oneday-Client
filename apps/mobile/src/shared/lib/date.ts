const ZONE = 'Asia/Seoul'
const MONTHS_IN_YEAR = 12

const seoulDay = new Intl.DateTimeFormat('en-CA', {
  timeZone: ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

const pad = (value: number) => String(value).padStart(2, '0')

// Day strings are calendar dates; UTC midnight keeps formatting free of the device time zone.
const toDate = (day: string) => new Date(`${day}T00:00:00Z`)

export const dayOf = (instant: string | Date) => seoulDay.format(new Date(instant))

export const today = () => dayOf(new Date())

// Seoul midnight of a calendar day, for date pickers.
export const startOfDay = (day: string) => new Date(`${day}T00:00:00+09:00`)

export const monthOf = (day: string) => day.slice(0, 7)

export const currentMonth = () => monthOf(today())

const splitMonth = (month: string) => {
  const [year = 0, value = 1] = month.split('-').map(Number)
  return { year, value }
}

export const shiftMonth = (month: string, amount: number) => {
  const { year, value } = splitMonth(month)
  const index = year * MONTHS_IN_YEAR + (value - 1) + amount
  return `${Math.floor(index / MONTHS_IN_YEAR)}-${pad((index % MONTHS_IN_YEAR) + 1)}`
}

export const monthRange = (month: string) => {
  const { year, value } = splitMonth(month)
  const lastDay = new Date(Date.UTC(year, value, 0)).getUTCDate()
  return { from: `${month}-01`, to: `${month}-${pad(lastDay)}` }
}

const partsOf = (formatter: Intl.DateTimeFormat, date: Date) =>
  Object.fromEntries(formatter.formatToParts(date).map((part) => [part.type, part.value]))

const longDay = new Intl.DateTimeFormat('en-US', {
  timeZone: 'UTC',
  weekday: 'short',
  month: 'long',
  day: 'numeric',
  year: 'numeric',
})

// "Tue June 16, 2026", as in the Figma Today subtitle.
export const formatLongDay = (day: string) => {
  const parts = partsOf(longDay, toDate(day))
  return `${parts.weekday} ${parts.month} ${parts.day}, ${parts.year}`
}

const shortDay = new Intl.DateTimeFormat('en-US', {
  timeZone: 'UTC',
  weekday: 'short',
  month: 'short',
  day: 'numeric',
})

export const formatShortDay = (day: string) => shortDay.format(toDate(day))

const monthTitle = new Intl.DateTimeFormat('en-US', {
  timeZone: 'UTC',
  month: 'long',
  year: 'numeric',
})

export const formatMonth = (month: string) => monthTitle.format(toDate(`${month}-01`))

const time = new Intl.DateTimeFormat('en-US', {
  timeZone: ZONE,
  hour: 'numeric',
  minute: '2-digit',
})

export const formatTime = (instant: string) => time.format(new Date(instant))

const shortMonth = new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', month: 'short' })

export const formatShortMonth = (month: string) => shortMonth.format(toDate(`${month}-01`))
