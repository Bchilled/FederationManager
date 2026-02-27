import { useState } from 'react'
import { useGameStore } from '../store/gameStore'

type Scene = 'gorilla_1' | 'dhawn_talk' | 'match_chaos' | 'fired' | 'settlement' | 'company_name'

interface DialogOption { id: string; text: string; result?: string }

const DHAWN_OPTIONS: DialogOption[] = [
  { id: 'a', text: '"No — the boss needs you to tap."', result: "Dhawn stares at you a beat too long. \"Fine. I'll tap.\" But his eyes say something different." },
  { id: 'b', text: '"Passing out could work, actually."', result: "\"Yeah?\" He almost smiles. \"I like that better. More dramatic.\" You nod. But the boss said tap." },
  { id: 'c', text: '"Burt loves to cry — let\'s not make this a big deal."', result: "Dhawn laughs bitterly. \"It's always a big deal with Burt.\" He adjusts his gear and says nothing else." },
  { id: 'd', text: '"You\'re a professional. I know you\'ll do what\'s right."', result: "He gives you a look. It's not a good one. \"Sure, boss.\"" },
]

export default function StoryOpening() {
  const setPhase = useGameStore(s => s.setPhase)
  const setStoryFlag = useGameStore(s => s.setStoryFlag)
  const startNewGame = useGameStore(s => s.startNewGame)
  const gameMode = useGameStore(s => s.gameMode)
  const difficulty = useGameStore(s => s.difficulty)

  const [scene, setScene] = useState<Scene>('gorilla_1')
  const [dialogResult, setDialogResult] = useState<string | null>(null)
  const [chosenOption, setChosenOption] = useState<string | null>(null)
  const [playerName, setPlayerName] = useState('')
  const [nameError, setNameError] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [companyError, setCompanyError] = useState('')

  function chooseOption(opt: DialogOption) {
    setChosenOption(opt.id)
    setDialogResult(opt.result ?? null)
    setStoryFlag('dhawn_response', opt.id)
    setTimeout(() => setScene('match_chaos'), 3000)
  }

  function submitPlayerName() {
    const name = playerName.trim()
    if (!name) { setNameError('You need a name. Even a bad one.'); return }
    setStoryFlag('playerName', name)
    setScene('settlement')
  }

  function submitCompanyName() {
    const name = companyName.trim()
    if (!name) { setCompanyError("Your company needs a name."); return }
    if (name.length < 2) { setCompanyError("A little longer."); return }
    startNewGame(gameMode, difficulty)
    setStoryFlag('companyName', name)
    setPhase('company_setup')
  }

  const boxClass = "bg-fm-card border border-fm-border rounded-lg p-8 max-w-2xl w-full"
  const narClass  = "text-fm-muted text-sm leading-relaxed italic"
  const headClass = "font-display text-fm-gold uppercase tracking-widest text-sm mb-4"
  const btnClass  = "py-2 px-6 rounded border border-fm-border hover:border-fm-text/60 bg-fm-bg hover:bg-fm-card text-fm-text text-sm transition-all cursor-pointer"
  const primClass = "py-2 px-6 rounded border border-fm-gold/60 hover:border-fm-gold bg-fm-gold/10 hover:bg-fm-gold/20 text-fm-gold-light text-sm transition-all cursor-pointer"

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-fm-black p-8 overflow-y-auto">
      {/* Scene: Gorilla backstage */}
      {scene === 'gorilla_1' && (
        <div className={boxClass}>
          <div className={headClass}>WWG Presents — Apex Pay-Per-View</div>
          <div className="space-y-4 mb-6">
            <p className={narClass}>Backstage. Gorilla position. The crowd is thirty thousand strong and the building is shaking.</p>
            <p className={narClass}>Tonight is Burt Hard vs. Dhawn Masters. Retirement match. The boss's orders are simple: Burt wins, Dhawn taps, Dhawn goes home.</p>
            <p className={narClass}>You've worked every small job in this company for seven years to be standing in this spot. Tonight is supposed to be perfect.</p>
            <p className="text-fm-text leading-relaxed">Dhawn Masters is warming up in the corner. He sees you coming and pulls one earbud out.</p>
          </div>
          <button className={primClass} onClick={() => setScene('dhawn_talk')}>
            Approach Dhawn →
          </button>
        </div>
      )}

      {/* Scene: Talk to Dhawn */}
      {scene === 'dhawn_talk' && (
        <div className={boxClass}>
          <div className={headClass}>Gorilla Position — T-minus 12 minutes</div>
          <div className="space-y-4 mb-6">
            <p className="text-fm-text">"Dhawn — we set on the finish? After your signature, line up dead center. Wait for Burt's submission. We need you in the camera looking into people's living rooms. Fans love you. Give them a memory."</p>
            <p className={narClass}>Dhawn is quiet for a moment. When he speaks, it's measured.</p>
            <p className="text-fm-text italic">"You know I'd rather not tap. A guy like me... maybe I pass out?"</p>
          </div>
          {!chosenOption && (
            <div className="flex flex-col gap-3">
              {DHAWN_OPTIONS.map(opt => (
                <button key={opt.id} className={btnClass} onClick={() => chooseOption(opt)}>
                  {opt.text}
                </button>
              ))}
            </div>
          )}
          {dialogResult && (
            <div className="mt-6 space-y-4">
              <p className={narClass}>{dialogResult}</p>
              <p className={narClass}>Someone from production shouts Dhawn's name. He runs through the curtains. The pyro detonates. You feel it in your chest.</p>
              <p className={narClass}>You sit at your monitor and start going through emails...</p>
            </div>
          )}
        </div>
      )}

      {/* Scene: The chaos */}
      {scene === 'match_chaos' && (
        <div className={boxClass}>
          <div className={headClass}>Monitor Feed — Live</div>
          <div className="space-y-4 mb-6">
            <p className={narClass}>You're half-reading a sponsorship email when the boss starts screaming.</p>
            <p className={narClass}>On the monitor: Dhawn doesn't sell the finisher. He rolls to the ropes — wrong position. The submission locks in. Dhawn is supposed to be crying. He's not crying.</p>
            <p className="text-fm-text font-bold text-fm-red">He gives the camera the middle finger.</p>
            <p className={narClass}>He reverses. The Bitter Bruised Broadkick connects — not a work. Burt's head snaps back. Real contact. The arena explodes. Burt goes down hard. Dhawn pins him.</p>
            <p className="text-fm-gold font-display tracking-widest text-sm">NEW CHAMPION.</p>
            <p className={narClass}>Medics flood the ring. Reports coming in that Burt may never wrestle again. Dhawn grabs the mic.</p>
            <p className="text-fm-text italic">"Tomorrow night... I will be live on WWA: Wrestling with Attitude."</p>
            <p className={narClass}>He drops the mic and walks out. Backstage erupts. A brawl breaks out in gorilla. The boss takes a punch to the face. He gets up, bleeding, eyes scanning the room.</p>
          </div>
          <button className={primClass} onClick={() => setScene('fired')}>
            Continue →
          </button>
        </div>
      )}

      {/* Scene: Fired */}
      {scene === 'fired' && (
        <div className={boxClass}>
          <div className={headClass}>Gorilla — Immediate Aftermath</div>
          <div className="space-y-4 mb-6">
            <p className="text-fm-text">"How did this happen?" The boss is shaking. "Where is—"</p>
            <p className={narClass}>His eyes land on you. The room goes quiet.</p>
          </div>
          {!playerName ? (
            <div className="space-y-4">
              <p className="text-fm-text">What's your name?</p>
              <input
                type="text"
                placeholder="Your name..."
                value={playerName}
                onChange={e => { setPlayerName(e.target.value); setNameError('') }}
                onKeyDown={e => e.key === 'Enter' && submitPlayerName()}
                maxLength={32}
                className="w-full bg-fm-bg border border-fm-border rounded px-4 py-2 text-fm-text focus:outline-none focus:border-fm-gold/60 font-body"
              />
              {nameError && <p className="text-fm-red text-sm">{nameError}</p>}
              <button className={primClass} onClick={submitPlayerName}>Submit</button>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-fm-text italic">"{playerName}?" The boss sneers. "It doesn't matter what your trash name is. You're fired. Get out of my building."</p>
              <p className={narClass}>Seven years. Every small job. Every late night. Every thankless task. Crushed in four seconds.</p>
              <p className={narClass}>You walk out into the cold.</p>
              <button className={primClass} onClick={() => setScene('settlement')}>
                (Read your phone) →
              </button>
            </div>
          )}
        </div>
      )}

      {/* Scene: Settlement */}
      {scene === 'settlement' && (
        <div className={boxClass}>
          <div className={headClass}>Email — 11:47 PM</div>
          <div className="space-y-4 mb-6">
            <div className="bg-fm-bg rounded p-4 border border-fm-border font-mono text-sm text-fm-muted">
              <p className="text-fm-text font-bold mb-2">RE: Wrongful Termination — Settlement</p>
              <p>Per the terms of your departure and labor arbitration clause...</p>
              <p className="mt-2 text-fm-gold">Settlement deposited: <span className="text-fm-gold-light font-bold">$312,500</span></p>
              <p className="mt-2 text-fm-muted/60">Non-disparagement clause in full effect.</p>
            </div>
            <p className={narClass}>You sit in the parking lot reading it twice. Three times.</p>
            <p className="text-fm-text">$312,500. That's enough to start something. That's enough to build something.</p>
            <p className="text-fm-text italic">Maybe you can show him.</p>
          </div>
          <button className={primClass} onClick={() => setScene('company_name')}>
            Start your company →
          </button>
        </div>
      )}

      {/* Scene: Company name */}
      {scene === 'company_name' && (
        <div className={boxClass}>
          <div className={headClass}>The First Decision</div>
          <div className="space-y-4 mb-6">
            <p className="text-fm-text">Every promotion starts with a name. What do you want yours to be?</p>
            <p className={narClass}>Choose carefully. This is what will be on the marquee, on the t-shirts, on the lips of wrestling fans everywhere. Or nowhere. That part's on you.</p>
          </div>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Your promotion name..."
              value={companyName}
              onChange={e => { setCompanyName(e.target.value); setCompanyError('') }}
              onKeyDown={e => e.key === 'Enter' && submitCompanyName()}
              maxLength={48}
              className="w-full bg-fm-bg border border-fm-border rounded px-4 py-2 text-fm-text focus:outline-none focus:border-fm-gold/60 font-body text-lg"
            />
            {companyError && <p className="text-fm-red text-sm">{companyError}</p>}
            <button className={primClass} onClick={submitCompanyName}>
              Let's build this. →
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
