import { useGameStore } from '../store/gameStore'

declare global {
  interface Window {
    electronAPI?: {
      minimize: () => void
      maximize: () => void
      close:    () => void
    }
  }
}

export default function TitleBar() {
  const company     = useGameStore(s => s.company)
  const currentWeek = useGameStore(s => s.currentWeek)
  const quarter     = useGameStore(s => s.currentQuarter)
  const year        = useGameStore(s => s.currentYear)
  const saveGame    = useGameStore(s => s.saveGame)

  return (
    <div className="drag-region h-9 flex items-center justify-between px-4 bg-fm-black border-b border-fm-border/40 flex-shrink-0">
      <div className="no-drag flex items-center gap-4">
        <span className="font-display text-fm-gold text-xs tracking-widest uppercase">
          {company?.name ?? 'FWM'}
        </span>
        <span className="text-fm-muted text-xs">
          Week {currentWeek} · Q{quarter} · Year {year}
        </span>
      </div>

      <div className="no-drag flex items-center gap-3">
        <button
          onClick={saveGame}
          className="text-fm-muted hover:text-fm-gold text-xs transition-colors cursor-pointer px-2 py-1 rounded hover:bg-fm-card"
        >
          Save
        </button>
        {window.electronAPI && (
          <div className="flex items-center gap-1 ml-2">
            <button onClick={() => window.electronAPI!.minimize()} className="w-3 h-3 rounded-full bg-fm-border hover:bg-yellow-500 transition-colors cursor-pointer" />
            <button onClick={() => window.electronAPI!.maximize()} className="w-3 h-3 rounded-full bg-fm-border hover:bg-green-500 transition-colors cursor-pointer" />
            <button onClick={() => window.electronAPI!.close()} className="w-3 h-3 rounded-full bg-fm-border hover:bg-red-500 transition-colors cursor-pointer" />
          </div>
        )}
      </div>
    </div>
  )
}
