import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'

import { configureApiAuth } from 'shared/api/client'
import { queryClient } from 'shared/api/query-client'

import { clearSession, loadSession, saveSession, type Session } from '../../lib/session-store'

type SessionContextValue = {
  session: Session | null
  isReady: boolean
  startSession: (session: Session) => Promise<void>
  endSession: () => Promise<void>
}

const SessionContext = createContext<SessionContextValue | null>(null)

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [isReady, setIsReady] = useState(false)
  const tokenRef = useRef<string | null>(null)

  const endSession = useCallback(async () => {
    tokenRef.current = null
    setSession(null)
    queryClient.clear()
    await clearSession()
  }, [])

  const startSession = useCallback(async (next: Session) => {
    tokenRef.current = next.token
    setSession(next)
    await saveSession(next)
  }, [])

  useEffect(() => {
    configureApiAuth({ getToken: () => tokenRef.current, onUnauthorized: () => void endSession() })
  }, [endSession])

  useEffect(() => {
    loadSession().then((stored) => {
      tokenRef.current = stored?.token ?? null
      setSession(stored)
      setIsReady(true)
    })
  }, [])

  const value = useMemo(
    () => ({ session, isReady, startSession, endSession }),
    [session, isReady, startSession, endSession],
  )
  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
}

export function useSession() {
  const value = useContext(SessionContext)
  if (!value) throw new Error('useSession must be used inside SessionProvider')
  return value
}
