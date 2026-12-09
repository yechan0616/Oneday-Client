import { useMutation } from '@tanstack/react-query'

import { apiFetch } from 'shared/api/client'

import { useSession } from '../components/SessionProvider/session-provider.index'

// The local session ends even if the server call fails; the token then just expires.
export function useSignOut() {
  const { endSession } = useSession()
  return useMutation({
    mutationFn: () =>
      apiFetch<void>('/api/v1/auth/sign-out', { method: 'POST' }).catch(() => undefined),
    onSettled: () => endSession(),
  })
}
