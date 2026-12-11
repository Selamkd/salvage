import { createContext, useContext } from 'react'
import type { User } from '../lib/api'

export type AuthValue = {
  user: User | null
  setUser: (u: User) => void
  signOut: () => void
}

export const AuthContext = createContext<AuthValue | null>(null)

export function useAuth(): AuthValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
