export default function Placeholder({ title, note }: { title: string; note: string }) {
  return (
    <div className="py-16 text-center">
      <h1 className="text-3xl">{title}</h1>
      <p className="mx-auto mt-2 max-w-xs text-ink/60">{note}</p>
    </div>
  )
}
