import { Desktop } from '@system/desktop/Desktop'
import { MenuBar } from '@system/menu-bar/MenuBar'
import { Dock } from '@system/dock/Dock'
import { WindowManager } from '@system/window-manager/WindowManager'

/**
 * App — Root component for the macOS-like Virtual Desktop Simulator
 *
 * Layout (back-to-front):
 *   1. Desktop   — wallpaper + icons (z-0)
 *   2. Windows   — window manager layer (z-auto via store)
 *   3. MenuBar   — fixed top (z-9999)
 *   4. Dock      — fixed bottom center (z-9998)
 */
function App() {
  return (
    <div className="shell-container" data-testid="shell-container">
      {/* Layer 0: Desktop background + icons */}
      <Desktop />

      {/* Layer 1: Window Manager — renders all virtual windows */}
      <WindowManager />

      {/* Layer 2: Menu Bar (fixed top) */}
      <MenuBar />

      {/* Layer 3: Dock (fixed bottom center) */}
      <Dock />
    </div>
  )
}

export default App