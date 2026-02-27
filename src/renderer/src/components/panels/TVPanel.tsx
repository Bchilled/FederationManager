import { useState } from 'react'
import { useGameStore } from '../../store/gameStore'
import { TVTab } from '../../types'
import WrestlerCard from '../WrestlerCard'
import { formatMoney } from '../../engine/financeEngine'

export default function TVPanel() {
  const [tab, setTab] = useState<TVTab>('roster')
  const roster       = useGameStore(s => s.roster)
  const showHistory  = useGameStore(s => s.showHistory)
  const championships = useGameStore(s => s.championships)
  const ledger       = useGameStore(s => s.ledger)
  const darkEvents   = useGameStore(s => s.darkEvents)
  const company      = useGameStore(s => s.company)
  const popularity   = useGameStore(s => s.popularity)
  const morality     = useGameStore(s => s.morality)
  const money        = useGameStore(s => s.money)
  const releaseWrestler = useGameStore(s => s.releaseWrestler)

  const tabs: { id: TVTab; label: string }[] = [
    { id: 'roster',       label: 'Roster' },
    { id: 'shows',        label: 'Shows' },
    { id: 'championships',label: 'Belts' },
    { id: 'reports',      label: 'Reports' },
    { id: 'news',         label: 'Scores' },
  ]

  return (
    <div className="flex flex-col h-full bg-fm-bg border border-fm-border/60 rounded-lg overflow-hidden">
      {/* TV bezel / header */}
      <div className="bg-fm-black px-3 py-2 flex items-center gap-1 flex-shrink-0 border-b border-fm-border/40">
        <div className="w-2 h-2 rounded-full bg-fm-red animate-pulse" />
        <span className="text-fm-muted text-xs ml-1 font-mono">LIVE</span>
        <div className="flex-1" />
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`px-2 py-0.5 rounded text-xs transition-all cursor-pointer ${tab === t.id ? 'bg-fm-gold/20 text-fm-gold-light' : 'text-fm-muted hover:text-fm-text'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">

        {/* ROSTER */}
        {tab === 'roster' && (
          <div>
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-fm-text text-sm font-bold">Your Roster ({roster.length})</h2>
            </div>
            {roster.length === 0 && <p className="text-fm-muted text-sm text-center py-8">No wrestlers signed. Use the Laptop to browse available talent.</p>}
            <div className="space-y-2">
              {roster.map(w => (
                <WrestlerCard key={w.id} wrestler={w} compact showActions onRelease={() => releaseWrestler(w.id)} />
              ))}
            </div>
          </div>
        )}

        {/* SHOWS */}
        {tab === 'shows' && (
          <div>
            <h2 className="text-fm-text text-sm font-bold mb-3">Show History ({showHistory.length})</h2>
            {showHistory.length === 0 && <p className="text-fm-muted text-sm text-center py-8">No shows yet. Book your first event.</p>}
            {[...showHistory].reverse().map(show => (
              <div key={show.id} className="bg-fm-card border border-fm-border rounded p-3 mb-2">
                <div className="flex justify-between items-start mb-1">
                  <div className="font-bold text-fm-text text-sm">{show.name}</div>
                  <div className={`text-xs px-2 py-0.5 rounded ${show.result?.fanSentiment === 'red_hot' ? 'bg-fm-gold/20 text-fm-gold' : show.result?.fanSentiment === 'hot' ? 'bg-fm-green/20 text-fm-green' : show.result?.fanSentiment === 'hostile' ? 'bg-fm-red/20 text-fm-red' : 'bg-fm-border text-fm-muted'}`}>
                    {show.result?.fanSentiment?.replace('_', ' ').toUpperCase() ?? 'PENDING'}
                  </div>
                </div>
                <div className="text-xs text-fm-muted">{show.venueName} · Week {show.week}</div>
                {show.result && (
                  <div className="flex gap-4 mt-2 text-xs">
                    <span className="text-fm-text">Pop: <span className="text-fm-gold">{show.result.overallPop.toFixed(0)}</span></span>
                    <span className="text-fm-text">Att: <span className="text-fm-text">{show.result.attendance.toLocaleString()}</span></span>
                    <span className="text-fm-text">Net: <span className={show.result.gateRevenue + show.result.merchandiseRevenue - show.result.costs >= 0 ? 'text-fm-green' : 'text-fm-red'}>
                      {formatMoney(show.result.gateRevenue + show.result.merchandiseRevenue - show.result.costs)}
                    </span></span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* CHAMPIONSHIPS */}
        {tab === 'championships' && (
          <div>
            <h2 className="text-fm-text text-sm font-bold mb-3">Championships</h2>
            {championships.filter(c => !c.isRetired).map(c => (
              <div key={c.id} className="bg-fm-card border border-fm-border rounded p-3 mb-2">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-display text-fm-gold tracking-wide text-sm">{c.name}</div>
                    <div className="text-xs text-fm-muted mt-0.5">{c.tier.toUpperCase()} · Legacy: {c.legacyScore}</div>
                  </div>
                  <div className="text-right text-xs">
                    {c.currentHolderName ? (
                      <span className="text-fm-text">{c.currentHolderName}</span>
                    ) : (
                      <span className="text-fm-muted italic">Vacant</span>
                    )}
                  </div>
                </div>
                {c.history.length > 0 && (
                  <div className="mt-2 text-xs text-fm-muted">{c.history.length} reign{c.history.length !== 1 ? 's' : ''} in history</div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* REPORTS */}
        {tab === 'reports' && (
          <div>
            <h2 className="text-fm-text text-sm font-bold mb-3">Financial Ledger</h2>
            {/* Triangle */}
            <div className="grid grid-cols-3 gap-2 mb-4">
              {[
                { label: 'Money', value: money, color: 'text-fm-gold' },
                { label: 'Popularity', value: popularity, color: 'text-fm-blue' },
                { label: 'Morality', value: morality, color: 'text-fm-green' },
              ].map(s => (
                <div key={s.label} className="bg-fm-card border border-fm-border rounded p-2 text-center">
                  <div className={`text-xl font-bold ${s.color}`}>{s.value.toFixed(0)}</div>
                  <div className="text-fm-muted text-xs">{s.label}</div>
                  <div className="h-1 bg-fm-border rounded mt-1 overflow-hidden">
                    <div className={`h-full ${s.color.replace('text-', 'bg-')}`} style={{ width: `${s.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
            {/* Cash */}
            {company && (
              <div className="bg-fm-card border border-fm-border rounded p-3 mb-3">
                <div className="text-fm-muted text-xs mb-1">Cash on Hand</div>
                <div className={`text-2xl font-bold ${company.money >= 0 ? 'text-fm-green' : 'text-fm-red'}`}>
                  {formatMoney(company.money)}
                </div>
              </div>
            )}
            {/* Ledger entries */}
            <div className="space-y-2">
              {[...ledger].slice(-10).reverse().map((l, i) => (
                <div key={i} className="bg-fm-card border border-fm-border rounded p-2 flex justify-between text-xs">
                  <span className="text-fm-muted">Week {l.week}</span>
                  <span className="text-fm-text">+{formatMoney(l.income)}</span>
                  <span className="text-fm-muted">-{formatMoney(l.expenses)}</span>
                  <span className={l.net >= 0 ? 'text-fm-green' : 'text-fm-red'}>{formatMoney(l.net)}</span>
                </div>
              ))}
            </div>
            {/* Dark events */}
            {darkEvents.filter(e => !e.resolved).length > 0 && (
              <div className="mt-4">
                <h3 className="text-fm-red text-xs uppercase tracking-widest mb-2">Active Incidents</h3>
                {darkEvents.filter(e => !e.resolved).map(e => (
                  <div key={e.id} className="bg-fm-red/10 border border-fm-red/30 rounded p-2 mb-2 text-xs text-fm-text">
                    {e.description}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* NEWS TICKER */}
        {tab === 'news' && (
          <div>
            <h2 className="text-fm-text text-sm font-bold mb-3">Industry Pulse</h2>
            <div className="space-y-2">
              {[
                { headline: 'WWG ratings down 8% from last quarter', category: 'WWG' },
                { headline: 'Dhawn Masters draws record WWA debut ratings', category: 'WWA' },
                { headline: 'Colosseum match format trending on wrestling social media', category: 'Trending' },
                { headline: 'Three indie promotions closed this month due to low attendance', category: 'Industry' },
                { headline: 'Ticket prices for live events up 12% industry-wide', category: 'Industry' },
                { headline: 'Wrestler pay disputes becoming more common across promotions', category: 'Labor' },
              ].map((n, i) => (
                <div key={i} className="bg-fm-card border border-fm-border rounded p-2 text-xs">
                  <span className="text-fm-gold text-xs uppercase tracking-wider mr-2">[{n.category}]</span>
                  <span className="text-fm-text">{n.headline}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
