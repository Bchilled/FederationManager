import { useEffect, useState } from 'react'
import { useGameStore } from '../store/gameStore'

type Stage = 'black' | 'snowcorp' | 'smoke' | 'title' | 'done'

export default function IntroSequence() {
  const setPhase = useGameStore(s => s.setPhase)
  const [stage, setStage] = useState<Stage>('black')

  useEffect(() => {
    const seq: [Stage, number][] = [
      ['black', 800],
      ['snowcorp', 1800],
      ['smoke', 1200],
      ['title', 2500],
      ['done', 0]
    ]
    let timer: ReturnType<typeof setTimeout>
    let i = 0
    function next() {
      if (i >= seq.length - 1) { setPhase('main_menu'); return }
      const [s, delay] = seq[i]
      setStage(s)
      i++
      timer = setTimeout(next, delay)
    }
    next()
    return () => clearTimeout(timer)
  }, [setPhase])

  function skip() { setPhase('main_menu') }

  return (
    <div
      className="w-full h-full flex items-center justify-center bg-black cursor-pointer select-none"
      onClick={skip}
    >
      {/* Snowcorp logo */}
      {(stage === 'snowcorp' || stage === 'smoke') && (
        <div className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-700 ${stage === 'smoke' ? 'opacity-0 blur-sm scale-110' : 'opacity-100'}`}>
          <div className="text-white/80 tracking-[0.5em] uppercase text-sm font-body mb-2">
            SNOWCORP GAMES
          </div>
          <div className="text-white/20 text-xs tracking-widest">presents</div>
        </div>
      )}

      {/* Smoke dissolve (CSS trick — just fade to white then black) */}
      {stage === 'smoke' && (
        <div className="absolute inset-0 bg-white/10 animate-fade-in" />
      )}

      {/* Title card */}
      {stage === 'title' && (
        <div className="flex flex-col items-center gap-3 animate-fade-in">
          <div
            className="font-display uppercase text-fm-gold"
            style={{ fontSize: 'clamp(2rem, 6vw, 5rem)', letterSpacing: '0.12em', textShadow: '0 0 60px #d4a01780' }}
          >
            FEDERATION
          </div>
          <div
            className="font-display uppercase text-white"
            style={{ fontSize: 'clamp(1.2rem, 3.5vw, 2.8rem)', letterSpacing: '0.3em' }}
          >
            WRESTLING MANAGER
          </div>
          <div className="h-px w-48 bg-fm-gold/40 mt-2" />
        </div>
      )}

      {/* Skip hint */}
      {stage !== 'black' && (
        <div className="absolute bottom-6 right-8 text-white/20 text-xs">Click to skip</div>
      )}
    </div>
  )
}
