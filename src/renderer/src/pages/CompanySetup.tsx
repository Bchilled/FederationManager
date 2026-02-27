import { useState } from 'react'
import { useGameStore } from '../store/gameStore'
import { Ring } from '../types'

const RING_PRESETS: { id: number; label: string; ring: Ring; cost: number }[] = [
  { id: 1, label: 'Budget Package', cost: 8000, ring: { size: 'small', ropeType: 'rope', cushionQuality: 'basic', cost: 8000 } },
  { id: 2, label: 'Standard Package', cost: 18000, ring: { size: 'standard', ropeType: 'rope', cushionQuality: 'standard', cost: 18000 } },
  { id: 3, label: 'Premium Package', cost: 35000, ring: { size: 'large', ropeType: 'wire', cushionQuality: 'premium', cost: 35000 } },
]

const SIZES = ['small', 'standard', 'large'] as const
const ROPES = ['rope', 'wire'] as const
const CUSHIONS = ['basic', 'standard', 'premium'] as const

const SIZE_DESC: Record<string, string> = {
  small: 'Affordable. Amateurs shine, superstars underperform.',
  standard: 'The balanced choice. Works for everyone.',
  large: 'Premium feel. Green talent struggles, veterans thrive.'
}
const ROPE_DESC: Record<string, string> = {
  rope: 'Traditional. Fans expect it.',
  wire: 'Edgier look. Higher injury risk, better heat in hardcore matches.'
}
const CUSHION_DESC: Record<string, string> = {
  basic: 'Cheap. Wrestlers will know.',
  standard: 'Gets the job done.',
  premium: 'Professional quality. Wrestlers appreciate it.'
}

const RING_COSTS: Record<string, number> = {
  'small-basic': 8000, 'small-standard': 10000, 'small-premium': 14000,
  'standard-basic': 14000, 'standard-standard': 18000, 'standard-premium': 24000,
  'large-basic': 24000, 'large-standard': 30000, 'large-premium': 38000,
}

export default function CompanySetup() {
  const setPhase    = useGameStore(s => s.setPhase)
  const foundCompany = useGameStore(s => s.foundCompany)
  const storyFlags  = useGameStore(s => s.storyFlags)
  const gameMode    = useGameStore(s => s.gameMode)
  const difficulty  = useGameStore(s => s.difficulty)

  const defaultName = (storyFlags['companyName'] as string) ?? ''
  const playerName  = (storyFlags['playerName']  as string) ?? 'Boss'

  const startMoney = difficulty === 'easy' ? 500000 : difficulty === 'normal' ? 312500 : 200000

  const [companyName, setCompanyName]   = useState(defaultName)
  const [nameError, setNameError]       = useState('')
  const [usePreset, setUsePreset]       = useState<number | null>(2)
  const [ringSize, setRingSize]         = useState<Ring['size']>('standard')
  const [ropeType, setRopeType]         = useState<Ring['ropeType']>('rope')
  const [cushion, setCushion]           = useState<Ring['cushionQuality']>('standard')
  const [step, setStep]                 = useState<'name' | 'ring'>('name')

  const ringCost = usePreset !== null
    ? RING_PRESETS.find(p => p.id === usePreset)!.cost
    : (RING_COSTS[`${ringSize}-${cushion}`] ?? 18000)

  const remaining = startMoney - ringCost

  function applyPreset(id: number) {
    const p = RING_PRESETS.find(r => r.id === id)!
    setUsePreset(id)
    setRingSize(p.ring.size)
    setRopeType(p.ring.ropeType)
    setCushion(p.ring.cushionQuality)
  }

  function goToRing() {
    const n = companyName.trim()
    if (!n) { setNameError('Enter a company name.'); return }
    setNameError('')
    setStep('ring')
  }

  function finish() {
    const ring: Ring = {
      size: ringSize,
      ropeType,
      cushionQuality: cushion,
      cost: ringCost
    }
    foundCompany(
      companyName.trim() || defaultName || 'Your Promotion',
      playerName,
      ring,
      remaining
    )
  }

  const selCard = (selected: boolean) =>
    `p-3 rounded border cursor-pointer transition-all text-sm ${selected ? 'border-fm-gold bg-fm-gold/10 text-fm-gold-light' : 'border-fm-border bg-fm-card text-fm-text hover:border-fm-muted'}`

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-fm-black p-8 overflow-y-auto">
      <div className="max-w-xl w-full space-y-6">

        {/* Header */}
        <div className="text-center">
          <h1 className="font-display text-fm-gold uppercase tracking-widest text-2xl">Company Setup</h1>
          <p className="text-fm-muted text-sm mt-1">
            Starting capital: <span className="text-fm-gold-light font-bold">${startMoney.toLocaleString()}</span>
          </p>
        </div>

        {/* Step: Name */}
        {step === 'name' && (
          <div className="space-y-4">
            {gameMode === 'sandbox' && (
              <div>
                <label className="text-fm-muted text-xs uppercase tracking-widest block mb-2">Your Name</label>
                <input
                  type="text" placeholder="Your name (boss)..." maxLength={32}
                  className="w-full bg-fm-bg border border-fm-border rounded px-4 py-2 text-fm-text focus:outline-none focus:border-fm-gold/60"
                />
              </div>
            )}
            <div>
              <label className="text-fm-muted text-xs uppercase tracking-widest block mb-2">Promotion Name</label>
              <input
                type="text"
                placeholder="e.g. Renegade Pro Wrestling..."
                value={companyName}
                onChange={e => { setCompanyName(e.target.value); setNameError('') }}
                onKeyDown={e => e.key === 'Enter' && goToRing()}
                maxLength={48}
                className="w-full bg-fm-bg border border-fm-border rounded px-4 py-2 text-fm-text text-lg focus:outline-none focus:border-fm-gold/60"
              />
              {nameError && <p className="text-fm-red text-sm mt-1">{nameError}</p>}
            </div>
            <button onClick={goToRing} className="w-full py-3 rounded border border-fm-gold/60 hover:border-fm-gold bg-fm-gold/10 hover:bg-fm-gold/20 text-fm-gold-light font-display tracking-widest uppercase transition-all cursor-pointer">
              Next: Buy a Ring →
            </button>
          </div>
        )}

        {/* Step: Ring */}
        {step === 'ring' && (
          <div className="space-y-6">
            <div className="text-center">
              <p className="text-fm-text text-sm">Every promotion needs a ring. Choose how much you want to spend.</p>
            </div>

            {/* Presets */}
            <div>
              <div className="text-fm-muted text-xs uppercase tracking-widest mb-2">Quick Packages</div>
              <div className="grid grid-cols-3 gap-3">
                {RING_PRESETS.map(p => (
                  <div key={p.id} className={selCard(usePreset === p.id)} onClick={() => applyPreset(p.id)}>
                    <div className="font-bold text-xs">{p.label}</div>
                    <div className="text-fm-muted text-xs mt-1">${p.cost.toLocaleString()}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-fm-muted text-xs text-center">— or customize —</div>

            {/* Custom */}
            <div className="grid grid-cols-3 gap-4">
              {/* Size */}
              <div>
                <div className="text-fm-muted text-xs uppercase tracking-widest mb-2">Ring Size</div>
                {SIZES.map(s => (
                  <div key={s} className={`${selCard(ringSize === s)} mb-2`} onClick={() => { setRingSize(s); setUsePreset(null) }}>
                    <div className="capitalize">{s}</div>
                    <div className="text-xs text-fm-muted mt-1">{SIZE_DESC[s]}</div>
                  </div>
                ))}
              </div>
              {/* Rope */}
              <div>
                <div className="text-fm-muted text-xs uppercase tracking-widest mb-2">Rope Type</div>
                {ROPES.map(r => (
                  <div key={r} className={`${selCard(ropeType === r)} mb-2`} onClick={() => { setRopeType(r); setUsePreset(null) }}>
                    <div className="capitalize">{r}</div>
                    <div className="text-xs text-fm-muted mt-1">{ROPE_DESC[r]}</div>
                  </div>
                ))}
              </div>
              {/* Cushion */}
              <div>
                <div className="text-fm-muted text-xs uppercase tracking-widest mb-2">Mat Quality</div>
                {CUSHIONS.map(c => (
                  <div key={c} className={`${selCard(cushion === c)} mb-2`} onClick={() => { setCushion(c); setUsePreset(null) }}>
                    <div className="capitalize">{c}</div>
                    <div className="text-xs text-fm-muted mt-1">{CUSHION_DESC[c]}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div className="bg-fm-card border border-fm-border rounded p-4 text-sm flex justify-between items-center">
              <div>
                <span className="text-fm-muted">Ring cost: </span>
                <span className="text-fm-gold-light">${ringCost.toLocaleString()}</span>
              </div>
              <div>
                <span className="text-fm-muted">Remaining: </span>
                <span className={remaining < 50000 ? 'text-fm-red' : 'text-fm-green'}>${remaining.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button onClick={() => setStep('name')} className="flex-1 py-3 rounded border border-fm-border text-fm-muted hover:text-fm-text text-sm transition-all cursor-pointer">
                ← Back
              </button>
              <button onClick={finish} className="flex-1 py-3 rounded border border-fm-gold/60 hover:border-fm-gold bg-fm-gold/10 hover:bg-fm-gold/20 text-fm-gold-light font-display tracking-widest uppercase transition-all cursor-pointer">
                Open for Business →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
