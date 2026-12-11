import { Link } from 'react-router-dom'

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className={`font-display text-2xl font-semibold tracking-tight ${light ? 'text-white' : 'text-burgundy-700'}`}>
      salvage<span className={light ? 'text-burgundy-200' : 'text-burgundy-400'}>.</span>
    </Link>
  )
}
