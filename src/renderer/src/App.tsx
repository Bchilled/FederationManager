import { Routes, Route, Navigate } from 'react-router-dom'
import { useGameStore } from './store/gameStore'
import IntroSequence from './pages/IntroSequence'
import MainMenu from './pages/MainMenu'
import StoryOpening from './pages/StoryOpening'
import ModeSelect from './pages/ModeSelect'
import CompanySetup from './pages/CompanySetup'
import GameDesk from './pages/GameDesk'

export default function App() {
  const phase = useGameStore(s => s.phase)

  return (
    <div className="w-full h-full bg-fm-black overflow-hidden">
      <Routes>
        <Route path="/" element={<PhaseRouter phase={phase} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

function PhaseRouter({ phase }: { phase: string }) {
  switch (phase) {
    case 'intro':        return <IntroSequence />
    case 'main_menu':    return <MainMenu />
    case 'story_opening':return <StoryOpening />
    case 'mode_select':  return <ModeSelect />
    case 'company_setup':return <CompanySetup />
    case 'game':         return <GameDesk />
    default:             return <MainMenu />
  }
}
