import { useGameStore, hasSavedGame } from '../store/gameStore'

export default function MainMenu() {
  const setPhase = useGameStore(s => s.setPhase)
  const loadGame  = useGameStore(s => s.loadGame)
  const hasSave = hasSavedGame()

  function handleResume() {
    loadGame()
  }

  function handleNewGame() {
    setPhase('mode_select')
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-fm-black relative overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-5"
        style={{ backgroundImage: 'repeating-linear-gradient(0deg,transparent,transparent 2px,#d4a017 2px,#d4a017 3px)', backgroundSize: '100% 60px' }}
      />

      {/* Logo */}
      <div className="relative z-10 flex flex-col items-center mb-16">
        <div
          className="font-display uppercase text-fm-gold text-center"
          style={{ fontSize: 'clamp(2.5rem,5vw,4.5rem)', letterSpacing: '0.1em', textShadow: '0 0 40px #d4a01760,0 2px 0 #000' }}
        >
          FEDERATION
        </div>
        <div
          className="font-display uppercase text-white text-center"
          style={{ fontSize: 'clamp(1rem,2.5vw,2rem)', letterSpacing: '0.35em', opacity: 0.85 }}
        >
          WRESTLING MANAGER
        </div>
        <div className="h-px w-64 bg-gradient-to-r from-transparent via-fm-gold/60 to-transparent mt-4" />
      </div>

      {/* Menu */}
      <div className="relative z-10 flex flex-col gap-4 w-72">
        {/* Resume — primary */}
        <button
          onClick={handleResume}
          disabled={!hasSave}
          className={`
            group relative py-4 px-8 rounded border transition-all duration-200
            ${hasSave
              ? 'border-fm-gold/60 bg-fm-gold/10 hover:bg-fm-gold/20 hover:border-fm-gold text-fm-gold-light hover:glow-gold cursor-pointer'
              : 'border-fm-border/30 bg-fm-card/30 text-fm-muted cursor-not-allowed opacity-40'}
            font-display tracking-widest text-lg uppercase
          `}
        >
          Resume Game
          {hasSave && <span className="absolute right-4 top-1/2 -translate-y-1/2 text-fm-gold/40 text-xs">▶</span>}
        </button>

        {/* New Game */}
        <button
          onClick={handleNewGame}
          className="py-3 px-8 rounded border border-fm-border hover:border-fm-text/60 bg-fm-card hover:bg-fm-card/80 text-fm-text hover:text-white transition-all duration-200 font-display tracking-widest uppercase cursor-pointer"
        >
          New Game
        </button>

        {/* Multiplayer — locked */}
        <button
          disabled
          className="py-3 px-8 rounded border border-fm-border/20 bg-transparent text-fm-muted/30 font-display tracking-widest uppercase cursor-not-allowed relative"
        >
          Multiplayer
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-fm-muted/30">Coming Soon</span>
        </button>

        {/* Settings */}
        <button
          onClick={() => {/* TODO: settings modal */}}
          className="py-3 px-8 rounded border border-fm-border/40 hover:border-fm-border bg-transparent text-fm-muted hover:text-fm-text transition-all duration-200 font-display tracking-widest uppercase cursor-pointer"
        >
          Settings
        </button>
      </div>

      {/* Footer */}
      <div className="absolute bottom-6 text-fm-muted/30 text-xs tracking-widest">
        SNOWCORP GAMES — v0.1.0
      </div>
    </div>
  )
}
