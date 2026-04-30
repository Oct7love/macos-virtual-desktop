import { useState, useCallback } from 'react'
import { useWindowStore } from '@system/window-manager/useWindowStore'

/**
 * Dock — Bottom dock bar (macOS style, MVP core)
 *
 * Features:
 *   - Fixed bottom center
 *   - Glass background (blur + translucent)
 *   - Fish-eye magnification on hover
 *   - Running indicator dot (from window store)
 *   - Bounce animation on click
 *   - Separator before Trash
 *   - Click to launch app (create window)
 *   - Click running app to minimize/restore
 */

interface DockItem {
  id: string
  name: string
  icon: string
}

const DOCK_ITEMS: DockItem[] = [
  { id: 'finder',    name: 'Finder',    icon: '📁' },
  { id: 'terminal',  name: 'Terminal',  icon: '💻' },
  { id: 'notes',     name: 'Notes',     icon: '📝' },
  { id: 'calculator',name: 'Calculator',icon: '🧮' },
  { id: 'minecraft', name: 'Minecraft', icon: '🎮' },
]

const TRASH_ITEM: DockItem = { id: 'trash', name: 'Trash', icon: '🗑️' }

export function Dock() {
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [bouncingId, setBouncingId] = useState<string | null>(null)

  const createWindow = useWindowStore((s) => s.createWindow)
  const minimizeWindow = useWindowStore((s) => s.minimizeWindow)
  const restoreWindow = useWindowStore((s) => s.restoreWindow)
  const focusWindow = useWindowStore((s) => s.focusWindow)
  const windows = useWindowStore((s) => s.windows)

  const handleClick = useCallback((item: DockItem) => {
    if (item.id === 'trash') {
      // Trash doesn't create windows (MVP)
      setBouncingId(item.id)
      setTimeout(() => setBouncingId(null), 600)
      return
    }

    const appWindows = windows.filter((w) => w.appId === item.id)

    if (appWindows.length === 0) {
      // No windows for this app → create a new one
      createWindow({
        appId: item.id,
        title: item.name,
      })
      setBouncingId(item.id)
      setTimeout(() => setBouncingId(null), 600)
    } else {
      // App has windows
      const allMinimized = appWindows.every((w) => w.isMinimized)
      const topWindow = appWindows.sort((a, b) => b.zIndex - a.zIndex)[0]

      if (allMinimized) {
        // All minimized → restore the top one
        restoreWindow(topWindow.id)
      } else if (topWindow.isFocused) {
        // Focused → minimize
        minimizeWindow(topWindow.id)
      } else {
        // Not focused → bring to front
        focusWindow(topWindow.id)
      }
    }
  }, [windows, createWindow, minimizeWindow, restoreWindow, focusWindow])

  return (
    <div
      className="fixed bottom-1.5 left-1/2 -translate-x-1/2 flex items-end px-3 pb-1.5 pt-1 rounded-2xl"
      style={{
        background: 'var(--bg-dock)',
        backdropFilter: 'var(--blur-glass)',
        WebkitBackdropFilter: 'var(--blur-glass)',
        border: '0.5px solid rgba(255, 255, 255, 0.25)',
        boxShadow: 'var(--shadow-dock)',
        zIndex: 9998,
      }}
      data-testid="dock"
      onMouseLeave={() => setHoveredId(null)}
    >
      {/* Main apps */}
      {DOCK_ITEMS.map((item) => {
        const isRunning = windows.some((w) => w.appId === item.id)
        return (
          <DockIcon
            key={item.id}
            item={item}
            isRunning={isRunning}
            hoveredId={hoveredId}
            bouncingId={bouncingId}
            onHover={setHoveredId}
            onClick={handleClick}
          />
        )
      })}

      {/* Separator */}
      <div
        className="mx-1.5 self-stretch flex items-center"
        data-testid="dock-separator"
      >
        <div className="w-px h-8 bg-white/20 rounded-full" />
      </div>

      {/* Trash */}
      <DockIcon
        item={TRASH_ITEM}
        isRunning={false}
        hoveredId={hoveredId}
        bouncingId={bouncingId}
        onHover={setHoveredId}
        onClick={handleClick}
      />
    </div>
  )
}

/* ---- Dock Icon ---- */

interface DockIconProps {
  item: DockItem
  isRunning: boolean
  hoveredId: string | null
  bouncingId: string | null
  onHover: (id: string | null) => void
  onClick: (item: DockItem) => void
}

function DockIcon({ item, isRunning, hoveredId, bouncingId, onHover, onClick }: DockIconProps) {
  const isHovered = hoveredId === item.id
  const isBouncing = bouncingId === item.id

  // Fish-eye scale: hovered icon is biggest
  const getScale = () => {
    if (!hoveredId) return 1
    if (isHovered) return 1.45
    return 1
  }

  const scale = getScale()

  return (
    <div
      className="flex flex-col items-center cursor-default"
      style={{
        transform: `scale(${scale}) translateY(${isHovered ? -8 : 0}px)`,
        transition: 'transform 0.15s ease-out',
        zIndex: isHovered ? 10 : 1,
      }}
      data-testid={`dock-item-${item.id}`}
      onMouseEnter={() => onHover(item.id)}
    >
      {/* Tooltip */}
      {isHovered && (
        <div
          className="absolute -top-8 px-2.5 py-1 rounded text-[11px] text-white whitespace-nowrap animate-fade-in"
          style={{
            background: 'rgba(0,0,0,0.75)',
            backdropFilter: 'blur(8px)',
          }}
        >
          {item.name}
        </div>
      )}

      {/* Icon container */}
      <div
        className={`flex items-center justify-center rounded-[11px] bg-white/8
                    transition-colors duration-100
                    ${isHovered ? 'bg-white/15' : ''}
                    ${isBouncing ? 'animate-dock-bounce' : ''}`}
        style={{
          width: 'var(--dock-icon-size)',
          height: 'var(--dock-icon-size)',
        }}
        onClick={() => onClick(item)}
      >
        <span className="text-[26px] select-none">{item.icon}</span>
      </div>

      {/* Running indicator */}
      {isRunning && (
        <div
          className="w-1 h-1 rounded-full bg-white/80 mt-0.5"
          data-testid={`dock-running-${item.id}`}
        />
      )}
    </div>
  )
}
