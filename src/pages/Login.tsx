import { useEffect, useState, type FormEvent } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../auth/context'
import Logo from '../components/Logo'
import OtpInput from '../components/OtpInput'
import { DEV_OTP, SUBCITIES, normalizePhone, requestOtp, updateProfile, verifyOtp } from '../lib/api'

type Step = 'phone' | 'otp' | 'profile'
const RESEND_SECONDS = 30

export default function Login() {
  const { user, setUser } = useAuth()
  const location = useLocation()
  const from = (location.state as { from?: string } | null)?.from ?? '/'

  const [step, setStep] = useState<Step>(user && !user.name ? 'profile' : 'phone')
  const [phone, setPhone] = useState(user?.phone.replace('+251', '') ?? '')
  const [code, setCode] = useState('')
  const [name, setName] = useState('')
  const [area, setArea] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [cooldown, setCooldown] = useState(0)

  useEffect(() => {
    if (cooldown <= 0) return
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000)
    return () => clearTimeout(t)
  }, [cooldown])

  // Already signed in with a finished profile → go where they were headed.
  if (user?.name) return <Navigate to={from} replace />

  const run = async (fn: () => Promise<void>) => {
    setBusy(true)
    setError('')
    try {
      await fn()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong')
    } finally {
      setBusy(false)
    }
  }

  const sendCode = (e?: FormEvent) => {
    e?.preventDefault()
    void run(async () => {
      await requestOtp(phone)
      setCode('')
      setCooldown(RESEND_SECONDS)
      setStep('otp')
    })
  }

  const verify = (e: FormEvent) => {
    e.preventDefault()
    void run(async () => {
      const u = await verifyOtp(phone, code)
      setUser(u)
      setStep(u.name ? 'phone' : 'profile') // returning users are redirected by the guard above
    })
  }

  const saveProfile = (e: FormEvent) => {
    e.preventDefault()
    if (!user) return
    void run(async () => {
      setUser(await updateProfile(user.phone, { name: name.trim(), area }))
    })
  }

  const normalized = normalizePhone(phone)

  return (
    <div className="-mx-4 -my-6 grid min-h-[calc(100dvh-8rem)] md:mx-0 md:my-0 md:grid-cols-2 md:overflow-hidden md:rounded-3xl md:border md:border-sand">
      {/* Brand panel */}
      <aside className="relative flex flex-col justify-between overflow-hidden bg-burgundy-700 px-6 py-8 text-white md:p-12">
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-burgundy-600/60" />
        <div className="absolute -bottom-24 -left-10 h-64 w-64 rounded-full bg-burgundy-800/70" />
        <div className="relative"><Logo light /></div>
        <div className="relative mt-10 md:mt-0">
          <h1 className="text-4xl leading-tight md:text-5xl">Wear it.<br />Swap it.<br />Pass it on.</h1>
          <p className="mt-4 max-w-xs text-burgundy-100">Pre-loved fashion from people across Addis. Buy it, or trade your closet for theirs.</p>
        </div>
      </aside>

      {/* Form panel */}
      <section className="flex flex-col justify-center px-6 py-10 md:p-12">
        <div className="mx-auto w-full max-w-sm">
          {step === 'phone' && (
            <form onSubmit={sendCode} className="space-y-5">
              <div>
                <h2 className="text-3xl">Welcome</h2>
                <p className="mt-1 text-ink/60">Enter your phone number. We’ll text you a code.</p>
              </div>
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium">Phone number</span>
                <div className="flex gap-2">
                  <span className="flex items-center rounded-2xl border border-sand bg-white px-4 text-base text-ink/70">🇪🇹 +251</span>
                  <input
                    className="field"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel-national"
                    placeholder="9XX XXX XXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    autoFocus
                  />
                </div>
              </label>
              {error && <p role="alert" className="text-sm text-burgundy-600">{error}</p>}
              <button className="btn-primary w-full" disabled={!normalized || busy}>{busy ? 'Sending…' : 'Send code'}</button>
              <p className="text-center text-xs text-ink/50">By continuing you agree to Salvage’s terms and privacy policy.</p>
            </form>
          )}

          {step === 'otp' && (
            <form onSubmit={verify} className="space-y-5">
              <div>
                <h2 className="text-3xl">Enter your code</h2>
                <p className="mt-1 text-ink/60">Sent to +251 {phone.replace(/^\+?251|^0/, '')}.{' '}
                  <button type="button" onClick={() => { setStep('phone'); setError('') }} className="font-medium text-burgundy-700 underline">Change</button>
                </p>
              </div>
              <OtpInput value={code} onChange={setCode} disabled={busy} />
              {import.meta.env.DEV && <p className="rounded-xl bg-burgundy-50 px-3 py-2 text-xs text-burgundy-800">Dev mode: use code <b>{DEV_OTP}</b></p>}
              {error && <p role="alert" className="text-sm text-burgundy-600">{error}</p>}
              <button className="btn-primary w-full" disabled={code.length < 6 || busy}>{busy ? 'Checking…' : 'Verify'}</button>
              <button type="button" className="btn-ghost w-full" disabled={cooldown > 0 || busy} onClick={() => sendCode()}>
                {cooldown > 0 ? `Resend code in ${cooldown}s` : 'Resend code'}
              </button>
            </form>
          )}

          {step === 'profile' && (
            <form onSubmit={saveProfile} className="space-y-5">
              <div>
                <h2 className="text-3xl">Almost there</h2>
                <p className="mt-1 text-ink/60">Tell buyers and swappers who you are.</p>
              </div>
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium">Your name</span>
                <input className="field" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Selam T." autoComplete="given-name" autoFocus />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium">Sub-city</span>
                <select className="field" value={area} onChange={(e) => setArea(e.target.value)}>
                  <option value="">Choose where you meet up</option>
                  {SUBCITIES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </label>
              {error && <p role="alert" className="text-sm text-burgundy-600">{error}</p>}
              <button className="btn-primary w-full" disabled={name.trim().length < 2 || !area || busy}>{busy ? 'Saving…' : 'Start exploring'}</button>
            </form>
          )}
        </div>
      </section>
    </div>
  )
}
