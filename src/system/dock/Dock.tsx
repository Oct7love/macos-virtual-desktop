/**
 * Dock - Bottom dock bar component (MVP core)
 * Features: fixed bottom, glass background, icon hover magnification, app launch
 */
export function Dock() {
  // Placeholder Dock items — will be replaced with real AppRegistry in Phase 2
  const dockItems = [
    { id: 'finder', name: 'Finder', icon: '📁' },
    { id: 'terminal', name: 'Terminal', icon: '💻' },
    { id: 'notes', name: 'Notes', icon: '📝' },
    { id: 'calculator', name: 'Calculator', icon: '🧮' },
    { id: 'minecraft', name: 'Minecraft', icon: '🎮' },
  ]

  return (
    <div
      className="fixed bottom-2 left-1/2 -translate-x-1/2 flex items-end gap-2 px-4 py-2 rounded-2xl"
      style={{
        background: 'var(--bg-dock)',
        backdropFilter: 'var(--blur-glass)',
        WebkitBackdropFilter: 'var(--blur-glass)',
        border: '0.5px solid rgba(255, 255, 255, 0.3)',
        zIndex: 9998,
      }}
      data-testid="dock"
    >
      {dockItems.map((item) => (
        <div
          key={item.id}
          className="flex flex-col items-center cursor-pointer transition-transform duration-150 hover:scale-150 hover:-translate-y-2"
          title={item.name}
          data-testid={`dock-item-${item.id}`}
        >
          <div className="w-12 h-12 flex items-center justify-center text-2xl rounded-xl bg-white/10">
            {item.icon}
          </div>
        </div>
      ))}
    </div>
  )
}