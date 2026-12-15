import { Link } from 'react-router-dom'
import { Grid, Photo, chip } from '../components/Items'
import { LISTINGS } from '../lib/listings'

export default function Home() {
  const [coat, , jacket] = LISTINGS
  return (
    <div className="space-y-5">
      <section className="rounded-[28px] bg-burgundy-700 p-4 text-white md:max-w-xl">
        <div className="flex items-center gap-3">
          <Photo item={jacket} className="h-24 w-20 shrink-0 rounded-2xl text-ink" />
          <span className="text-2xl" aria-hidden="true">⇄</span>
          <Photo item={coat} className="h-24 w-20 shrink-0 rounded-2xl text-ink" />
          <p className="font-bold">Swap your denim jacket for a wool coat</p>
        </div>
        <Link to={`/swap/${coat.id}`} className="btn mt-3 w-full bg-white text-black">Try a swap</Link>
      </section>
      <div className="flex gap-2 overflow-x-auto">
        {['All', 'Women', 'Men', 'Kids', 'Shoes', 'Bags'].map((c) => (
          <Link key={c} to={c === 'All' ? '/browse' : `/browse?category=${c}`} className={chip(c === 'All')}>{c}</Link>
        ))}
      </div>
      <h1 className="text-2xl font-bold">New near you</h1>
      <Grid items={LISTINGS} />
    </div>
  )
}
