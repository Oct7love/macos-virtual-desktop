/**
 * Desktop — Virtual desktop background
 *
 * Layers:
 *   1. Wallpaper (original gradient)
 *   2. Desktop icon grid (placeholder)
 *   3. Phase indicator overlay (temporary)
 */
export function Desktop() {
  return (
    <div className="absolute inset-0" style={{ zIndex: 0 }} data-testid="desktop">
      {/* Layer 1: Wallpaper — original gradient, macOS-like deep blue/purple */}
      <div
        className="absolute inset-0 animate-fade-in"
        style={{
          background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 40%, #24243e 100%)',
        }}
      />

      {/* Subtle radial light effect (original) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 45%, rgba(99,102,241,0.15) 0%, transparent 70%)',
        }}
      />

      {/* Layer 2: Desktop icon grid */}
      <DesktopIcons />

      {/* Layer 3: Phase indicator (temporary, removed in Phase 2) */}
      <PhaseBadge />
    </div>
  )
}

/* ---- Desktop Icon placeholders ---- */

const desktopIcons = [
  { id: 'hd', name: 'Macintosh HD', icon: '💿' },
  { id: 'documents', name: 'Documents', icon: '📄' },
  { id: 'downloads', name: 'Downloads', icon: '⬇️' },
]

function DesktopIcons() {
  return (
    <div className="absolute top-10 right-6 flex flex-col gap-4" data-testid="desktop-icons">
      {desktopIcons.map((item) => (
        <div
          key={item.id}
          className="flex flex-col items-center gap-1 w-[76px] cursor-default group"
          data-testid={`desktop-icon-${item.id}`}
        >
          <div
            className="w-[52px] h-[52px] flex items-center justify-center text-2xl rounded-lg
                        transition-colors duration-150 group-hover:bg-white/10"
          >
            {item.icon}
          </div>
          <span
            className="text-[11px] text-white text-center leading-tight px-1
                       drop-shadow-[0_1px_2px_rgba(0,0,0,0.7)]"
          >
            {item.name}
          </span>
        </div>
      ))}
    </div>
  )
}

/* ---- Phase Badge (temporary overlay) ---- */

function PhaseBadge() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <div className="text-center animate-fade-in">
        <h1 className="text-white/80 text-3xl font-light tracking-wide mb-2 drop-shadow-lg">
          macOS-like Virtual Desktop
        </h1>
        <p className="text-white/50 text-sm font-light tracking-widest uppercase">
          Phase 1 — Shell Layout
        </p>
      </div>
    </div>
  )
}