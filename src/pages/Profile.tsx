import { useAuth } from '../auth/context'

export default function Profile() {
  const { user, signOut } = useAuth()
  if (!user) return null
  return (
    <div className="mx-auto max-w-md space-y-6 py-6">
      <div className="flex items-center gap-4">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-burgundy-100 font-display text-2xl text-burgundy-700">{user.name.charAt(0).toUpperCase()}</span>
        <div>
          <h1 className="text-2xl">{user.name}</h1>
          <p className="text-sm text-ink/60">{user.area} · {user.phone}</p>
        </div>
      </div>
      <button onClick={signOut} className="btn-outline w-full">Sign out</button>
    </div>
  )
}
