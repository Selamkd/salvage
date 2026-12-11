import { useMemo, useState, type ReactNode } from 'react'
import { clearSession, getSession, type User } from '../lib/api'
import { AuthContext } from './context'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => getSession())
  const value = useMemo(
    () => ({
      user,
      setUser,
      signOut: () => {
        clearSession()
        setUser(null)
      },
    }),
    [user],
  )
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
