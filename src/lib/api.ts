
export type User = {
  id: string
  phone: string // normalized: +2519XXXXXXXX
  name: string
  area: string
  createdAt: string
}

export const SUBCITIES = [
  'Addis Ketema', 'Akaky Kaliti', 'Arada', 'Bole', 'Gullele', 'Kirkos',
  'Kolfe Keranio', 'Lideta', 'Nifas Silk-Lafto', 'Yeka', 'Lemi Kura',
] as const

export const DEV_OTP = '123456'
const USERS_KEY = 'salvage.mock.users'
const SESSION_KEY = 'salvage.session'
const wait = (ms = 600) => new Promise((r) => setTimeout(r, ms))

/** Accepts 09xxxxxxxx, 9xxxxxxxx, 07xxxxxxxx, +2519xxxxxxxx, 2517xxxxxxxx. Returns +251… or null. */
export function normalizePhone(input: string): string | null {
  const m = input.replace(/[\s-]/g, '').match(/^(?:\+?251|0)?([79]\d{8})$/)
  return m ? `+251${m[1]}` : null
}

function readUsers(): Record<string, User> {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) ?? '{}')
  } catch {
    return {}
  }
}
const writeUsers = (u: Record<string, User>) => localStorage.setItem(USERS_KEY, JSON.stringify(u))

export async function requestOtp(phone: string): Promise<void> {
  await wait()
  if (!normalizePhone(phone)) throw new Error('Enter a valid Ethiopian phone number')
}

export async function verifyOtp(phone: string, code: string): Promise<User> {
  await wait()
  const p = normalizePhone(phone)
  if (!p) throw new Error('Invalid phone number')
  if (code !== DEV_OTP) throw new Error('That code is not right. Try again.')
  const users = readUsers()
  const user = users[p] ?? { id: crypto.randomUUID(), phone: p, name: '', area: '', createdAt: new Date().toISOString() }
  users[p] = user
  writeUsers(users)
  localStorage.setItem(SESSION_KEY, p)
  return user
}

export async function updateProfile(phone: string, patch: Pick<User, 'name' | 'area'>): Promise<User> {
  await wait(400)
  const users = readUsers()
  const next = { ...users[phone], ...patch }
  users[phone] = next
  writeUsers(users)
  return next
}

export function getSession(): User | null {
  const p = localStorage.getItem(SESSION_KEY)
  return p ? (readUsers()[p] ?? null) : null
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY)
}
