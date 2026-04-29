/**
 * MenuBar - Top menu bar component
 * Renders: project logo (left), app name (left), status bar (right)
 */
export function MenuBar() {
  const now = new Date()
  const timeStr = now.toLocaleTimeString('zh-CN', {
    hour: '2-digit',
    minute: '2-digit',
  })
  const dateStr = now.toLocaleDateString('zh-CN', {
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  })

  return (
    <div
      className="fixed top-0 left-0 right-0 flex items-center justify-between px-3"
      style={{
        height: 'var(--menubar-height)',
        background: 'var(--bg-menubar)',
        backdropFilter: 'var(--blur-glass)',
        WebkitBackdropFilter: 'var(--blur-glass)',
        zIndex: 9999,
        borderBottom: '1px solid var(--border-light)',
      }}
      data-testid="menu-bar"
    >
      {/* Left side: Logo + App name */}
      <div className="flex items-center gap-4">
        <span className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
          🍎
        </span>
        <span className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
          模拟桌面
        </span>
        <span className="text-sm" style={{ color: 'var(--text-primary)' }}>
          文件  编辑  显示  帮助
        </span>
      </div>

      {/* Right side: Status bar */}
      <div className="flex items-center gap-3" style={{ color: 'var(--text-primary)' }}>
        <span className="text-xs">📶</span>
        <span className="text-xs">🔋</span>
        <span className="text-xs">🔊</span>
        <span className="text-xs">{dateStr}</span>
        <span className="text-xs font-medium">{timeStr}</span>
      </div>
    </div>
  )
}