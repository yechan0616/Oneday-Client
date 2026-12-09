import { useMutation } from '@tanstack/react-query'
import * as AppleAuthentication from 'expo-apple-authentication'

import type { AppleSignInRequest, UserSession } from '@oneday/api-types'

import { apiFetch } from 'shared/api/client'

import { useSession } from '../components/SessionProvider/session-provider.index'
import { createNonce } from '../lib/apple-nonce'

const DEMO_KEY = 'demo'

export class SignInCanceled extends Error {}

const isCanceled = (error: unknown) =>
  typeof error === 'object' &&
  error !== null &&
  (error as { code?: string }).code === 'ERR_REQUEST_CANCELED'

async function requestAppleSignIn(): Promise<AppleSignInRequest> {
  const nonce = await createNonce()
  try {
    const credential = await AppleAuthentication.signInAsync({
      requestedScopes: [
        AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
        AppleAuthentication.AppleAuthenticationScope.EMAIL,
      ],
      nonce: nonce.hashed,
    })
    if (!credential.identityToken) throw new Error('Apple returned no identity token')
    // Apple only sends fullName on the first sign-in
    const name = credential.fullName
      ? AppleAuthentication.formatFullName(credential.fullName).trim()
      : ''
    return { identityToken: credential.identityToken, nonce: nonce.raw, name: name || null }
  } catch (error) {
    if (isCanceled(error)) throw new SignInCanceled()
    throw error
  }
}

function useStartSession() {
  const { startSession } = useSession()
  return (session: UserSession) =>
    startSession({ token: session.token, expiresAt: session.expiresAt })
}

export function useAppleSignIn() {
  const start = useStartSession()
  return useMutation({
    mutationFn: async () =>
      apiFetch<UserSession>('/api/v1/auth/apple', {
        method: 'POST',
        body: await requestAppleSignIn(),
      }),
    onSuccess: start,
  })
}

export function useDevSignIn() {
  const start = useStartSession()
  return useMutation({
    mutationFn: () =>
      apiFetch<UserSession>('/api/v1/auth/dev', { method: 'POST', body: { key: DEMO_KEY } }),
    onSuccess: start,
  })
}
