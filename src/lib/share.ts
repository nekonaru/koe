export interface SharePayload {
  title: string
  language: string
  segments: Array<{ startMs: number; endMs: number; text: string; speaker?: number }>
  translations?: string[]
  translationLang?: string
  createdAt: number
}

const COMPRESSED = '1'
const PLAIN = '0'
const ENCRYPTED = '2'
const PBKDF2_ITERATIONS = 150_000

function subtle(): SubtleCrypto | null {
  try {
    return typeof crypto !== 'undefined' && crypto.subtle ? crypto.subtle : null
  } catch {
    return null
  }
}

async function deriveKey(passphrase: string, salt: Uint8Array<ArrayBuffer>, usage: KeyUsage): Promise<CryptoKey | null> {
  const api = subtle()
  if (!api) return null
  const material = await api.importKey('raw', new TextEncoder().encode(passphrase), 'PBKDF2', false, ['deriveKey'])
  return api.deriveKey(
    { name: 'PBKDF2', salt, iterations: PBKDF2_ITERATIONS, hash: 'SHA-256' },
    material,
    { name: 'AES-GCM', length: 256 },
    false,
    [usage],
  )
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = ''
  for (const byte of bytes) binary += String.fromCharCode(byte)
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function base64UrlToBytes(value: string): Uint8Array {
  const normalized = value.replace(/-/g, '+').replace(/_/g, '/')
  const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, '=')
  const binary = atob(padded)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i)
  return bytes
}

async function transformBytes(
  bytes: Uint8Array,
  transform: CompressionStream | DecompressionStream,
): Promise<Uint8Array<ArrayBuffer>> {
  const read = new Response(transform.readable).arrayBuffer()
  const input = new Uint8Array(bytes.byteLength)
  input.set(bytes)
  const writer = transform.writable.getWriter()
  const write = (async () => {
    await writer.write(input)
    await writer.close()
  })()
  const [buffer] = await Promise.all([read, write])
  return new Uint8Array(buffer)
}

export async function encodeShare(payload: SharePayload, passphrase?: string): Promise<string> {
  try {
    const bytes = new TextEncoder().encode(JSON.stringify(payload))
    let packed: Uint8Array<ArrayBuffer> = bytes
    let marker = PLAIN
    if (typeof CompressionStream === 'function') {
      try {
        packed = await transformBytes(bytes, new CompressionStream('deflate'))
        marker = COMPRESSED
      } catch {
        // Compression can fail on some platforms, fall back to plain JSON.
      }
    }
    if (passphrase && passphrase.length > 0) {
      const salt = crypto.getRandomValues(new Uint8Array(16))
      const iv = crypto.getRandomValues(new Uint8Array(12))
      const key = await deriveKey(passphrase, salt, 'encrypt')
      const api = subtle()
      if (!key || !api) return ''
      const sealed = new Uint8Array(await api.encrypt({ name: 'AES-GCM', iv }, key, packed))
      const combined = new Uint8Array(salt.length + iv.length + sealed.length)
      combined.set(salt)
      combined.set(iv, salt.length)
      combined.set(sealed, salt.length + iv.length)
      return ENCRYPTED + bytesToBase64Url(combined)
    }
    return marker + bytesToBase64Url(packed)
  } catch {
    return ''
  }
}

export async function decodeShare<T = SharePayload>(value: string, passphrase?: string): Promise<T | null> {
  try {
    if (typeof value !== 'string' || value.length < 2) return null
    const marker = value[0]
    if (marker !== COMPRESSED && marker !== PLAIN && marker !== ENCRYPTED) return null
    const body = value.slice(1)
    if (!/^[A-Za-z0-9_-]+$/.test(body)) return null

    let bytes = base64UrlToBytes(body)
    if (marker === ENCRYPTED) {
      if (!passphrase) return null
      if (bytes.length < 30) return null
      const salt = bytes.slice(0, 16)
      const iv = bytes.slice(16, 28)
      const sealed = bytes.slice(28)
      const key = await deriveKey(passphrase, salt, 'decrypt')
      const api = subtle()
      if (!key || !api) return null
      try {
        bytes = new Uint8Array(await api.decrypt({ name: 'AES-GCM', iv }, key, sealed))
      } catch {
        return null
      }
      // Encrypted payloads are always compressed before sealing.
      if (typeof DecompressionStream === 'function') {
        bytes = await transformBytes(bytes, new DecompressionStream('deflate'))
      }
    } else if (marker === COMPRESSED) {
      if (typeof DecompressionStream === 'function') {
        bytes = await transformBytes(bytes, new DecompressionStream('deflate'))
      } else {
        return null
      }
    }

    const json = new TextDecoder('utf-8', { fatal: true }).decode(bytes)
    const parsed = JSON.parse(json) as T
    if (parsed === null || typeof parsed !== 'object') return null
    return parsed
  } catch {
    return null
  }
}

export function shareUrl(payload: SharePayload, passphrase?: string): Promise<string> {
  return encodeShare(payload, passphrase).then((encoded) => {
    if (!encoded) return ''
    const base = typeof import.meta.env.BASE_URL === 'string' ? import.meta.env.BASE_URL : '/'
    const origin = typeof location !== 'undefined' && location.origin ? location.origin : ''
    return `${origin}${base}#share=${encoded}`
  })
}
