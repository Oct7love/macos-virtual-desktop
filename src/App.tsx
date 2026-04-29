import { Desktop } from '@system/desktop/Desktop'
import { MenuBar } from '@system/menu-bar/MenuBar'
import { Dock } from '@system/dock/Dock'

function App() {
  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Desktop area: wallpaper + icons */}
      <Desktop />

      {/* Menu bar: fixed at top */}
      <MenuBar />

      {/* Dock: fixed at bottom */}
      <Dock />

      {/* Window Manager will be rendered here (Phase 2) */}
    </div>
  )
}

export default App