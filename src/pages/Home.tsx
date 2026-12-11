import { Link } from 'react-router-dom'
import { SwapIcon } from '../components/Icons'

const CATEGORIES = [
  { label: 'Clothes', emoji: '👗' },
  { label: 'Shoes', emoji: '👟' },
  { label: 'Bags', emoji: '👜' },
  { label: 'Accessories', emoji: '🕶️' },
  { label: 'Kids', emoji: '🧸' },
  { label: 'Home', emoji: '🏺' },
]

// Placeholder data until the listings API exists.
const TINTS = ['bg-burgundy-100', 'bg-sand', 'bg-burgundy-50', 'bg-[#e8dccb]']
const FEED = [
  { id: 1, title: 'Denim jacket, size M', price: 1200, area: 'Bole', swap: true },
  { id: 2, title: 'White sneakers, 42', price: 1800, area: 'Kirkos', swap: true },
  { id: 3, title: 'Leather handbag', price: 2500, area: 'Yeka', swap: false },
  { id: 4, title: 'Traditional habesha kemis', price: 3200, area: 'Arada', swap: true },
  { id: 5, title: 'Vintage sunglasses', price: 600, area: 'Lideta', swap: false },
  { id: 6, title: 'Wool coat, size L', price: 2200, area: 'Bole', swap: true },
]

export default function Home() {
  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden rounded-3xl bg-burgundy-700 p-7 text-white md:p-12">
        <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-burgundy-600/60 md:h-72 md:w-72" />
        <div className="relative max-w-md">
          <p className="text-sm font-medium text-burgundy-200">New: swap your closet</p>
          <h1 className="mt-2 text-4xl leading-tight md:text-5xl">Trade what you’ve outgrown for what you’ll love.</h1>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/browse" className="btn bg-white text-burgundy-800 hover:bg-burgundy-50">Discover</Link>
            <Link to="/sell" className="btn border border-white/40 text-white hover:bg-white/10">List an item</Link>
          </div>
        </div>
      </section>

      <section>
        <div className="-mx-4 flex gap-4 overflow-x-auto px-4 pb-1 md:mx-0 md:px-0 [scrollbar-width:none]">
          {CATEGORIES.map((c) => (
            <Link key={c.label} to={`/browse?category=${c.label.toLowerCase()}`} className="flex shrink-0 flex-col items-center gap-2">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-sand text-2xl md:h-20 md:w-20 md:text-3xl">{c.emoji}</span>
              <span className="text-xs font-medium text-ink/70">{c.label}</span>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="text-2xl">Fresh finds</h2>
          <Link to="/browse" className="text-sm font-medium text-burgundy-700">View all</Link>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-3 lg:grid-cols-4">
          {FEED.map((item, i) => (
            <Link key={item.id} to="/browse" className="group block">
              <div className={`relative aspect-[4/5] overflow-hidden rounded-2xl ${TINTS[i % TINTS.length]}`}>
                <span className="absolute inset-0 flex items-center justify-center font-display text-6xl text-burgundy-700/20">{item.title.charAt(0)}</span>
                {item.swap && (
                  <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-burgundy-700 px-2.5 py-1 text-[11px] font-semibold text-white">
                    <SwapIcon className="h-3 w-3" />Swap
                  </span>
                )}
              </div>
              <p className="mt-2 line-clamp-1 text-sm font-medium">{item.title}</p>
              <p className="flex justify-between text-sm"><span className="font-semibold text-burgundy-700">Br {item.price.toLocaleString()}</span><span className="text-ink/50">{item.area}</span></p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
