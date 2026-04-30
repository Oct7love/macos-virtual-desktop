import { useWindowStore } from './useWindowStore'
import { Window } from './Window'

/**
 * WindowManager — Renders all non-minimized windows
 *
 * This is the "Layer 1" component in the shell layout:
 *   Desktop (z-0) → **Windows** → MenuBar (z-9999) → Dock (z-9998)
 *
 * Each window is rendered in its own Window wrapper.
 * Placeholder content shows app ID until real apps are integrated.
 */
export function WindowManager() {
  const windows = useWindowStore((s) => s.windows)

  // Only render non-minimized windows
  const visibleWindows = windows.filter((w) => !w.isMinimized)

  if (visibleWindows.length === 0) return null

  return (
    <div
      className="absolute inset-0 pointer-events-none"
      data-testid="window-manager"
    >
      {visibleWindows.map((win) => (
        <div key={win.id} className="pointer-events-auto">
          <Window window={win}>
            <PlaceholderContent appId={win.appId} title={win.title} />
          </Window>
        </div>
      ))}
    </div>
  )
}

/* ---- Placeholder content until real apps are integrated ---- */

function PlaceholderContent({ appId, title }: { appId: string; title: string }) {
  return (
    <div
      className="flex flex-col items-center justify-center h-full gap-3 text-gray-400 select-none"
      data-testid="placeholder-content"
    >
      <span className="text-4xl">
        {appId === 'finder' && '📁'}
        {appId === 'terminal' && '💻'}
        {appId === 'notes' && '📝'}
        {appId === 'calculator' && '🧮'}
        {appId === 'minecraft' && '🎮'}
        {!['finder', 'terminal', 'notes', 'calculator', 'minecraft'].includes(appId) && '🪟'}
      </span>
      <span className="text-sm font-medium text-gray-500">{title}</span>
      <span className="text-xs text-gray-400">App: {appId}</span>
    </div>
  )
}
