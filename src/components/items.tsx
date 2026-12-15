import { Link } from 'react-router-dom'
import { birr, type Listing } from '../lib/listings'

export function Photo({ item, className = '' }: { item: Listing; className?: string }) {
  return item.photo
    ? <img src={item.photo} alt={item.title} className={`object-cover ${className}`} />
    : <div className={`flex items-center justify-center bg-sand p-2 text-center text-xs text-ink/70 ${className}`}>{item.title}</div>
}

export function Grid({ items }: { items: Listing[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-3 lg:grid-cols-4">
      {items.map((i) => (
        <Link key={i.id} to={`/item/${i.id}`} className="block min-w-0">
          <Photo item={i} className="aspect-[4/5] w-full rounded-2xl" />
          <p className="mt-2 truncate text-sm font-semibold">{i.title}</p>
          <p className="truncate text-xs text-ink/60">{i.size}, {i.condition.toLowerCase()}, {i.area}</p>
          <p className="flex justify-between text-sm"><b>{birr(i.price)}</b>{i.swap && <span className="text-xs font-semibold text-burgundy-700">swaps</span>}</p>
        </Link>
      ))}
    </div>
  )
}

export const chip = (on: boolean) => `shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold ${on ? 'bg-black text-white' : 'bg-white'}`
