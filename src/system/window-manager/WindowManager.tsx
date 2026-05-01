import { useWindowStore } from './useWindowStore'
import { Window } from './Window'
import { FinderContent } from '@system/finder/FinderContent'

/**
 * WindowManager — Renders all non-minimized windows
 *
 * This is the "Layer 1" component in the shell layout:
 *   Desktop (z-0) → **Windows** → MenuBar (z-9999) → Dock (z-9998)
 *
 * Uses a content registry: apps with known appId render their own
 * content component; unknown apps get a generic placeholder.
 */

/** Registry: appId → content component */
const APP_CONTENT_REGISTRY: Record<string, React.ComponentType> = {
  finder: FinderContent,
  // Future: terminal: TerminalContent, notes: NotesContent, etc.
}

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
      {visibleWindows.map((win) => {
        const ContentComponent = APP_CONTENT_REGISTRY[win.appId] ?? PlaceholderContent
        return (
          <div key={win.id} className="pointer-events-auto">
            <Window window={win}>
              <ContentComponent />
            </Window>
          </div>
        )
      })}
    </div>
  )
}

/* ---- Placeholder content for unregistered apps ---- */

function PlaceholderContent() {
  return (
    <div
      className="flex flex-col items-center justify-center h-full gap-3 text-gray-400 select-none"
      data-testid="placeholder-content"
    >
      <span className="text-4xl">🪟</span>
      <span className="text-sm font-medium text-gray-500">Application</span>
    </div>
  )
}
