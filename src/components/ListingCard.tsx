import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { Listing } from '../lib/mock'
import { HeartIcon, SwapIcon } from './Icons'

const TINTS = ['bg-olive-100', 'bg-paper', 'bg-[#e9e4cf]', 'bg-olive-200/70']

export default function ListingCard({ item, index }: { item: Listing; index: number }) {
  const [liked, setLiked] = useState(false)
  return (
    <article className="group relative">
      <Link to="/browse" className="block">
        <div className={`relative aspect-[3/4] overflow-hidden rounded-2xl ${TINTS[index % TINTS.length]}`}>
          <span className="absolute -bottom-6 -right-2 text-[9rem] font-semibold leading-none text-olive-700/10 transition group-hover:scale-105">
            {item.title.charAt(0)}
          </span>
          <span className="eyebrow absolute left-2.5 top-2.5 rounded-md bg-cream/90 px-2 py-1 text-[10px] text-olive-800">{item.condition}</span>
          {item.swap && (
            <span className="eyebrow absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-md bg-marigold px-2 py-1 text-[10px] text-olive-900">
              <SwapIcon className="h-3 w-3" />Swap
            </span>
          )}
        </div>
        <div className="mt-2.5 flex items-baseline justify-between gap-2">
          <h3 className="line-clamp-1 text-[15px]">{item.title}</h3>
          <p className="shrink-0 text-[15px] font-semibold text-olive-700">Br {item.price.toLocaleString()}</p>
        </div>
        <p className="text-xs text-ink/55">{[item.size && `Size ${item.size}`, item.area].filter(Boolean).join(' · ')}</p>
        {item.swap && item.wants && (
          <p className="mt-2 line-clamp-1 rounded-lg bg-marigold-soft px-2.5 py-1.5 text-xs text-olive-900">
            <span className="font-semibold">Wants</span> {item.wants}
          </p>
        )}
      </Link>
      <button
        type="button"
        onClick={() => setLiked((v) => !v)}
        aria-pressed={liked}
        aria-label={liked ? 'Remove from favourites' : 'Save to favourites'}
        className={`absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-cream/90 transition active:scale-90 ${liked ? 'text-olive-700' : 'text-olive-700/60'}`}
      >
        <HeartIcon className="h-[18px] w-[18px]" filled={liked} />
      </button>
    </article>
  )
}
