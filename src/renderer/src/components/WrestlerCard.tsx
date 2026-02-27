import { Wrestler } from '../types'

interface Props {
  wrestler: Wrestler
  compact?: boolean
  selected?: boolean
  onClick?: () => void
  showActions?: boolean
  onSign?: (w: Wrestler) => void
  onRelease?: (w: Wrestler) => void
}

function StatBar({ label, value, color = 'bg-fm-gold' }: { label: string; value: number; color?: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-fm-muted text-xs w-10 flex-shrink-0">{label}</span>
      <div className="flex-1 h-1.5 bg-fm-border rounded-full overflow-hidden">
        <div className={`h-full ${color} rounded-full`} style={{ width: `${value}%` }} />
      </div>
      <span className="text-fm-muted text-xs w-6 text-right">{value}</span>
    </div>
  )
}

export default function WrestlerCard({ wrestler: w, compact, selected, onClick, showActions, onSign, onRelease }: Props) {
  const alignColor = w.alignment === 'face' ? 'text-fm-blue' : w.alignment === 'heel' ? 'text-fm-red' : 'text-fm-muted'
  const statusColor = w.contractStatus === 'your_roster' ? 'text-fm-green' : w.contractStatus === 'injured_out' ? 'text-fm-red' : 'text-fm-muted'

  if (compact) {
    return (
      <div
        onClick={onClick}
        className={`flex items-center gap-3 p-2 rounded cursor-pointer transition-all border ${selected ? 'border-fm-gold bg-fm-gold/10' : 'border-transparent hover:border-fm-border hover:bg-fm-card'}`}
      >
        <div className="w-8 h-8 rounded bg-fm-dim flex items-center justify-center text-fm-gold font-display text-sm flex-shrink-0">
          {w.name[0]}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-fm-text text-sm font-medium truncate">{w.name}</div>
          <div className="flex gap-2 text-xs">
            <span className={alignColor}>{w.alignment}</span>
            <span className="text-fm-muted">·</span>
            <span className="text-fm-muted">{w.style[0]}</span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-fm-gold text-xs">{w.stats.stardom}</div>
          <div className="text-fm-muted text-xs">★</div>
        </div>
      </div>
    )
  }

  return (
    <div
      onClick={onClick}
      className={`bg-fm-card border rounded-lg p-4 transition-all ${selected ? 'border-fm-gold shadow-lg' : 'border-fm-border hover:border-fm-muted'} ${onClick ? 'cursor-pointer' : ''}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="font-display text-fm-text text-base tracking-wide">{w.name}</div>
          <div className="flex gap-2 text-xs mt-0.5">
            <span className={alignColor}>{w.alignment}</span>
            <span className="text-fm-muted">·</span>
            <span className="text-fm-muted">{w.style.join(', ')}</span>
          </div>
        </div>
        <div className="text-right">
          <div className={`text-xs font-bold ${statusColor}`}>
            {w.contractStatus === 'your_roster' ? 'ON ROSTER' : w.contractStatus === 'injured_out' ? `INJURED ${w.injuryWeeksRemaining}w` : w.contractStatus === 'free_agent' ? 'FREE AGENT' : `@ ${w.currentPromotion}`}
          </div>
        </div>
      </div>

      {/* Info row */}
      <div className="flex gap-4 text-xs text-fm-muted mb-3">
        <span>{w.height}</span>
        <span>{w.weight} lbs</span>
        <span>{w.billedFrom}</span>
        <span>Age {w.age}</span>
      </div>

      {/* Stats */}
      <div className="space-y-1 mb-3">
        <StatBar label="STR" value={w.stats.physicality} />
        <StatBar label="ABL" value={w.stats.ability} />
        <StatBar label="★" value={w.stats.stardom} color="bg-fm-gold" />
        <StatBar label="MOR" value={w.stats.morale} color="bg-fm-green" />
        <StatBar label="CHR" value={w.stats.charisma} color="bg-fm-purple" />
      </div>

      {/* Record */}
      <div className="flex gap-3 text-xs mb-3">
        <span className="text-fm-green">{w.wins}W</span>
        <span className="text-fm-red">{w.losses}L</span>
        <span className="text-fm-muted">{w.draws}D</span>
        <span className="text-fm-muted ml-auto">${w.weeklyWage.toLocaleString()}/wk</span>
      </div>

      {/* Finisher */}
      <div className="text-xs text-fm-muted">
        <span className="text-fm-text/60">Finisher: </span>{w.finisher}
      </div>

      {/* Actions */}
      {showActions && (
        <div className="flex gap-2 mt-3 pt-3 border-t border-fm-border">
          {w.contractStatus !== 'your_roster' && onSign && (
            <button
              onClick={e => { e.stopPropagation(); onSign(w) }}
              className="flex-1 py-1 rounded border border-fm-green/50 hover:border-fm-green text-fm-green text-xs transition-all cursor-pointer"
            >
              Sign ${w.weeklyWage.toLocaleString()}/wk
            </button>
          )}
          {w.contractStatus === 'your_roster' && onRelease && (
            <button
              onClick={e => { e.stopPropagation(); onRelease(w) }}
              className="flex-1 py-1 rounded border border-fm-red/50 hover:border-fm-red text-fm-red text-xs transition-all cursor-pointer"
            >
              Release
            </button>
          )}
        </div>
      )}
    </div>
  )
}
