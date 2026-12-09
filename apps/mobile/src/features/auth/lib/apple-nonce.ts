import * as Crypto from 'expo-crypto'

// Apple gets the hash; the server gets the raw value and compares.
export async function createNonce() {
  const raw = Crypto.randomUUID()
  const hashed = await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, raw)
  return { raw, hashed }
}
