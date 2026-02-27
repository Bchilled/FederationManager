import { useState } from 'react'
import { useGameStore } from '../store/gameStore'
import { GameMode, Difficulty } from '../types'

const MODES: { id: GameMode; label: string; desc: string }[] = [
  { id: 'rpg', label: 'RPG Mode', desc: 'Start with the full story. You\'re backstage at the biggest show in WWG history — and everything is about to go wrong.' },
  { id: 'sandbox', label: 'Sandbox Mode', desc: 'No story. Full control from day one. Customize your starting money, competition, and every setting imaginable.' },
]

const DIFFICULTIES: { id: Difficulty; label: string; desc: string; color: string }[] = [
  { id: 'easy',         label: 'Easy',          color: 'text-fm-green',  desc: 'All the fun, none of the failure. Learn every mechanic at a relaxed pace.' },
  { id: 'normal',       label: 'Normal',        color: 'text-fm-gold',   desc: 'Humorous, full-featured, and forgiving. The recommended experience.' },
  { id: 'hard',         label: 'Hard',          color: 'text-fm-red',    desc: 'No aids. Real consequences. Follow the mechanics or fail.' },
  { id: 'super_series', label: 'Super Series',  color: 'text-purple-400', desc: 'Dark, gritty, rated-R. Death, scandal, and hardcore content. Not for everyone.' },
]

export default function ModeSelect() {
  const setPhase = useGameStore(s => s.setPhase)
  const startNewGame = useGameStore(s => s.startNewGame)
  const [mode, setMode] = useState<GameMode>('rpg')
  const [difficulty, setDifficulty] = useState<Difficulty>('normal')
  const [superConfirmed, setSuperConfirmed] = useState(false)

  function proceed() {
    if (difficulty === 'super_series' && !superConfirmed) {
      setSuperConfirmed(true)
      return
    }
    startNewGame(mode, difficulty)
    if (mode === 'rpg') {
      setPhase('story_opening')
    } else {
      setPhase('company_setup')
    }
  }

  const cardClass = (selected: boolean) =>
    `p-5 rounded-lg border cursor-pointer transition-all duration-200 ${selected ? 'border-fm-gold bg-fm-gold/10' : 'border-fm-border bg-fm-card hover:border-fm-border/80'}`

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-fm-black p-8 overflow-y-auto">
      <div className="max-w-2xl w-full space-y-8">
        <div className="text-center">
          <h1 className="font-display text-fm-gold uppercase tracking-widest text-2xl">New Game</h1>
          <p className="text-fm-muted text-sm mt-2">Choose your mode and difficulty.</p>
        </div>

        {/* Mode */}
        <div>
          <h2 className="text-fm-text/60 uppercase text-xs tracking-widest mb-3">Game Mode</h2>
          <div className="grid grid-cols-2 gap-4">
            {MODES.map(m => (
              <div key={m.id} className={cardClass(mode === m.id)} onClick={() => setMode(m.id)}>
                <div className="font-display uppercase tracking-wider text-fm-text mb-2">{m.label}</div>
                <div className="text-fm-muted text-xs leading-relaxed">{m.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Difficulty */}
        <div>
          <h2 className="text-fm-text/60 uppercase text-xs tracking-widest mb-3">Difficulty</h2>
          <div className="grid grid-cols-2 gap-3">
            {DIFFICULTIES.map(d => (
              <div key={d.id} className={cardClass(difficulty === d.id)} onClick={() => { setDifficulty(d.id); setSuperConfirmed(false) }}>
                <div className={`font-display uppercase tracking-wider text-sm mb-1 ${d.color}`}>{d.label}</div>
                <div className="text-fm-muted text-xs leading-relaxed">{d.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Super Series content warning */}
        {difficulty === 'super_series' && !superConfirmed && (
          <div className="border border-purple-500/40 bg-purple-500/10 rounded-lg p-4 text-sm text-purple-300">
            <div className="font-bold mb-1">Content Warning</div>
            <p className="text-purple-400/80 text-xs">Super Series contains dark themes including death, substance abuse, violence, and explicit content. This mode is intended for mature players. Click Start to confirm.</p>
          </div>
        )}

        {/* Start */}
        <button
          onClick={proceed}
          className="w-full py-4 rounded border border-fm-gold/60 hover:border-fm-gold bg-fm-gold/10 hover:bg-fm-gold/20 text-fm-gold-light font-display tracking-widest uppercase text-lg transition-all cursor-pointer"
        >
          {difficulty === 'super_series' && !superConfirmed ? 'I Understand — Start' : 'Start'}
        </button>

        <button onClick={() => setPhase('main_menu')} className="w-full text-fm-muted text-xs hover:text-fm-text transition-colors cursor-pointer text-center">
          ← Back to Main Menu
        </button>
      </div>
    </div>
  )
}
