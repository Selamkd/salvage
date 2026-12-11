import type { ReactNode } from 'react'

type P = { className?: string }
const base = (children: ReactNode, className = 'h-6 w-6') => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    {children}
  </svg>
)

export const HomeIcon = ({ className }: P) => base(<><path d="M3 11l9-8 9 8" /><path d="M5 10v10h14V10" /></>, className)
export const SearchIcon = ({ className }: P) => base(<><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></>, className)
export const PlusIcon = ({ className }: P) => base(<><path d="M12 5v14M5 12h14" /></>, className)
export const SwapIcon = ({ className }: P) => base(<><path d="M17 3l4 4-4 4" /><path d="M21 7H8" /><path d="M7 21l-4-4 4-4" /><path d="M3 17h13" /></>, className)
export const UserIcon = ({ className }: P) => base(<><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4-6 8-6s7 2 8 6" /></>, className)
export const HeartIcon = ({ className }: P) => base(<path d="M12 20s-7-4.5-9-9a5 5 0 019-3 5 5 0 019 3c-2 4.5-9 9-9 9z" />, className)
