import { useState, type FormEvent } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/context'
import { PlusIcon, SearchIcon } from './Icons'
import Logo from './Logo'

const linkCls = ({ isActive }: { isActive: boolean }) =>
  `text-sm font-medium transition hover:text-burgundy-700 ${isActive ? 'text-burgundy-700' : 'text-ink/60'}`

const tabCls = ({ isActive }: { isActive: boolean }) =>
  `py-3 text-[13px] ${isActive ? 'font-bold text-burgundy-700' : 'text-ink/60'}`

function SearchBar() {
  const navigate = useNavigate()
  const [q, setQ] = useState('')
  const submit = (e: FormEvent) => {
    e.preventDefault()
    navigate(q.trim() ? `/browse?q=${encodeURIComponent(q.trim())}` : '/browse')
  }
  return (
    <form onSubmit={submit} className="relative w-full">
      <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-ink/40" />
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="What are you looking for?"
        className="w-full rounded-full border border-sand bg-white py-2.5 pl-11 pr-4 text-sm outline-none focus:border-burgundy-600 focus:ring-4 focus:ring-burgundy-100"
      />
    </form>
  )
}

export default function Layout() {
  const { user } = useAuth()
  const signedIn = !!user?.name

  return (
    <div className="min-h-dvh pb-24 md:pb-0">
      <header className="sticky top-0 z-30 bg-cream/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
          <Logo />
          <div className="hidden flex-1 md:block md:max-w-md lg:mx-6"><SearchBar /></div>
          <nav className="ml-auto hidden items-center gap-6 md:flex">
            <NavLink to="/browse" className={linkCls}>Browse</NavLink>
            <NavLink to="/swaps" className={linkCls}>Swaps</NavLink>
            <Link to="/sell" className="btn-primary !py-2">Sell or swap</Link>
            {signedIn ? (
              <Link to="/profile" className="flex h-9 w-9 items-center justify-center rounded-full bg-burgundy-100 text-sm font-semibold text-burgundy-700" aria-label="Profile">
                {user.name.charAt(0).toUpperCase()}
              </Link>
            ) : (
              <Link to="/login" className="btn-outline !py-2">Sign in</Link>
            )}
          </nav>
          {!signedIn && <Link to="/login" className="btn-outline ml-auto !px-4 !py-2 md:hidden">Sign in</Link>}
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        <Outlet />
      </main>

    
      <nav className="fixed inset-x-3 bottom-[calc(env(safe-area-inset-bottom)+12px)] z-30 mx-auto flex h-[72px] max-w-md items-center justify-between rounded-full bg-white px-5 shadow-lg shadow-black/10 md:hidden">
        <NavLink to="/" end className={tabCls}>Home</NavLink>
        <NavLink to="/browse" className={tabCls}>Browse</NavLink>
        <Link to="/sell" aria-label="Sell an item" className="flex h-14 w-14 items-center justify-center rounded-full bg-black text-white active:scale-95">
          <PlusIcon className="h-7 w-7" />
        </Link>
        <NavLink to="/swaps" className={tabCls}>Swaps</NavLink>
        <NavLink to={signedIn ? '/profile' : '/login'} className={tabCls}>{signedIn ? 'You' : 'Sign in'}</NavLink>
      </nav>
    </div>
  )
}
