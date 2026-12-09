import * as SecureStore from 'expo-secure-store'

export type Session = {
  token: string
  expiresAt: string
}

const KEY = 'oneday.session'

const isSession = (value: unknown): value is Session =>
  typeof value === 'object' &&
  value !== null &&
  typeof (value as Session).token === 'string' &&
  typeof (value as Session).expiresAt === 'string'

export async function loadSession(): Promise<Session | null> {
  const raw = await SecureStore.getItemAsync(KEY)
  if (!raw) return null
  try {
    const value: unknown = JSON.parse(raw)
    if (isSession(value) && new Date(value.expiresAt).getTime() > Date.now()) return value
  } catch {
    // Corrupt entry: fall through and drop it.
  }
  await SecureStore.deleteItemAsync(KEY)
  return null
}

export const saveSession = (session: Session) =>
  SecureStore.setItemAsync(KEY, JSON.stringify(session))

export const clearSession = () => SecureStore.deleteItemAsync(KEY)
