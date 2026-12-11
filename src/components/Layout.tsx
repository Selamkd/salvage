import { useState, type FormEvent } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/context'
import { HomeIcon, PlusIcon, SearchIcon, SwapIcon, UserIcon } from './Icons'
import Logo from './Logo'

const linkCls = ({ isActive }: { isActive: boolean }) =>
  `text-sm font-medium transition hover:text-burgundy-700 ${isActive ? 'text-burgundy-700' : 'text-ink/60'}`

const tabCls = ({ isActive }: { isActive: boolean }) =>
  `flex flex-1 flex-col items-center gap-0.5 py-2 text-[11px] font-medium ${isActive ? 'text-burgundy-700' : 'text-ink/50'}`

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
    <div className="min-h-dvh pb-20 md:pb-0">
      <header className="sticky top-0 z-30 border-b border-sand bg-cream/90 backdrop-blur">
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
        <div className="px-4 pb-3 md:hidden"><SearchBar /></div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        <Outlet />
      </main>

      {/* Mobile bottom tabs */}
      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-sand bg-cream pb-[env(safe-area-inset-bottom)] md:hidden">
        <div className="mx-auto flex max-w-md items-end px-2">
          <NavLink to="/" end className={tabCls}><HomeIcon />Home</NavLink>
          <NavLink to="/browse" className={tabCls}><SearchIcon />Browse</NavLink>
          <Link to="/sell" aria-label="Sell or swap" className="-mt-5 mb-2 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-burgundy-700 text-white shadow-lg shadow-burgundy-900/30 active:scale-95">
            <PlusIcon className="h-7 w-7" />
          </Link>
          <NavLink to="/swaps" className={tabCls}><SwapIcon />Swaps</NavLink>
          <NavLink to={signedIn ? '/profile' : '/login'} className={tabCls}><UserIcon />{signedIn ? 'Profile' : 'Sign in'}</NavLink>
        </div>
      </nav>
    </div>
  )
}
