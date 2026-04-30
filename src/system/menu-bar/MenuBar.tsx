import { useState, useEffect } from 'react'

/**
 * MenuBar — Top menu bar (macOS style)
 *
 * Layout:
 *   Left:   system logo + active app name + menu items
 *   Right:  status icons + live clock
 *
 * Visual:
 *   - fixed top, full width, 25px height
 *   - semi-transparent glass background
 *   - subtle bottom border
 */
export function MenuBar() {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const timeStr = time.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })

  const dateStr = time.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })

  return (
    <div
      className="fixed top-0 left-0 right-0 flex items-center justify-between px-4"
      style={{
        height: 'var(--menubar-height)',
        background: 'var(--bg-menubar)',
        backdropFilter: 'var(--blur-glass)',
        WebkitBackdropFilter: 'var(--blur-glass)',
        zIndex: 9999,
        borderBottom: '0.5px solid var(--border-light)',
        color: 'var(--text-menu)',
        fontSize: '13px',
        lineHeight: '1',
      }}
      data-testid="menu-bar"
    >
      {/* Left: logo + app name + menus */}
      <div className="flex items-center gap-5">
        {/* System logo — original SVG, not Apple logo */}
        <SystemLogo />
        <span className="font-semibold text-[13px]">Virtual Desktop</span>
        <MenuItems items={['File', 'Edit', 'View', 'Window', 'Help']} />
      </div>

      {/* Right: status icons + clock */}
      <div className="flex items-center gap-4 text-[12px]">
        <StatusIcons />
        <span className="opacity-70">{dateStr}</span>
        <span className="font-medium tabular-nums">{timeStr}</span>
      </div>
    </div>
  )
}

/* ---- Sub-components ---- */

/** Original system logo (circle + grid pattern, not Apple) */
function SystemLogo() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" data-testid="system-logo">
      <circle cx="7" cy="7" r="6" fill="currentColor" opacity="0.9" />
      <rect x="5.5" y="2" width="3" height="3" rx="0.5" fill="white" opacity="0.9" />
      <rect x="5.5" y="9" width="3" height="3" rx="0.5" fill="white" opacity="0.9" />
      <rect x="2" y="5.5" width="3" height="3" rx="0.5" fill="white" opacity="0.9" />
      <rect x="9" y="5.5" width="3" height="3" rx="0.5" fill="white" opacity="0.9" />
    </svg>
  )
}

/** Menu items */
function MenuItems({ items }: { items: string[] }) {
  return (
    <div className="flex items-center gap-4">
      {items.map((item) => (
        <span
          key={item}
          className="cursor-default hover:bg-black/5 px-1 py-0.5 rounded text-[13px]"
        >
          {item}
        </span>
      ))}
    </div>
  )
}

/** Status icons — SVG originals, not emoji */
function StatusIcons() {
  return (
    <div className="flex items-center gap-3 opacity-80">
      {/* Wi-Fi */}
      <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" data-testid="icon-wifi">
        <path d="M8 12a1.5 1.5 0 110 3 1.5 1.5 0 010-3z" />
        <path d="M4.5 9.8a5 5 0 017 0" stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinecap="round" />
        <path d="M2 7a8 8 0 0112 0" stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      </svg>
      {/* Battery */}
      <svg width="18" height="12" viewBox="0 0 22 12" fill="currentColor" data-testid="icon-battery">
        <rect x="1" y="1" width="17" height="10" rx="2" stroke="currentColor" strokeWidth="1.2" fill="none" />
        <rect x="3" y="3" width="11" height="6" rx="1" fill="currentColor" opacity="0.7" />
        <rect x="19" y="4" width="2" height="4" rx="0.5" fill="currentColor" opacity="0.5" />
      </svg>
      {/* Search (Spotlight-like) */}
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" data-testid="icon-search">
        <circle cx="7" cy="7" r="5" />
        <line x1="10.5" y1="10.5" x2="14" y2="14" strokeLinecap="round" />
      </svg>
    </div>
  )
}