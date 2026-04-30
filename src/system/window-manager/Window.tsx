import { useCallback } from 'react'
import { useWindowStore } from './useWindowStore'
import { WindowButtons } from './WindowButtons'
import { useWindowDrag } from './useWindowDrag'
import { useWindowResize } from './useWindowResize'
import type { WindowState } from '@shared/types'

/**
 * Window — Single virtual window component
 *
 * Spec (frontend_guideline.md §4):
 *   - Titlebar: 38px height, centered title (13px)
 *   - Rounded top corners: 10px
 *   - Shadow: 0 22px 70px 4px rgba(0,0,0,0.2) + 0 0 0 0.5px rgba(0,0,0,0.1)
 *   - Inactive titlebar: #E8E8E8, Active: gradient #E8E8E8 → #D6D6D6
 *   - Resize handles on all 4 edges + 4 corners (6px grab area)
 *   - Content area fills remaining space below titlebar
 */

interface WindowProps {
  window: WindowState
  children?: React.ReactNode
}

const RESIZE_HANDLE_SIZE = 6

type ResizeDirection = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw'

const cursorMap: Record<ResizeDirection, string> = {
  n: 'ns-resize', s: 'ns-resize', e: 'ew-resize', w: 'ew-resize',
  ne: 'nesw-resize', nw: 'nwse-resize', se: 'nwse-resize', sw: 'nesw-resize',
}

export function Window({ window: win, children }: WindowProps) {
  const focusWindow = useWindowStore((s) => s.focusWindow)
  const moveWindow = useWindowStore((s) => s.moveWindow)
  const resizeWindow = useWindowStore((s) => s.resizeWindow)
  const removeWindow = useWindowStore((s) => s.removeWindow)
  const minimizeWindow = useWindowStore((s) => s.minimizeWindow)
  const toggleMaximize = useWindowStore((s) => s.toggleMaximize)

  const handleFocus = useCallback(() => {
    if (!win.isFocused) focusWindow(win.id)
  }, [win.id, win.isFocused, focusWindow])

  const { onDragStart } = useWindowDrag(win.id, win.position, moveWindow)
  const { onResizeStart } = useWindowResize(win, resizeWindow, moveWindow)

  return (
    <div
      data-testid={`window-${win.id}`}
      className="absolute"
      style={{
        left: win.position.x,
        top: win.position.y,
        width: win.size.width,
        height: win.size.height,
        zIndex: win.zIndex,
        borderRadius: 10,
        overflow: 'hidden',
        boxShadow: win.isFocused
          ? '0 22px 70px 4px rgba(0,0,0,0.2), 0 0 0 0.5px rgba(0,0,0,0.1)'
          : '0 8px 30px 2px rgba(0,0,0,0.12), 0 0 0 0.5px rgba(0,0,0,0.06)',
        display: 'flex',
        flexDirection: 'column',
        animation: 'windowOpen 0.2s ease-out',
      }}
      onMouseDown={handleFocus}
    >
      {/* ---- Titlebar ---- */}
      <div
        data-testid="window-titlebar"
        className="relative flex items-center justify-center select-none shrink-0"
        style={{
          height: 'var(--window-titlebar-height)',
          background: win.isFocused
            ? 'linear-gradient(180deg, #E8E8E8 0%, #D6D6D6 100%)'
            : '#E8E8E8',
          borderBottom: '1px solid rgba(0,0,0,0.12)',
          cursor: 'default',
        }}
        onMouseDown={onDragStart}
      >
        {/* Traffic-light buttons */}
        <WindowButtons
          isActive={win.isFocused}
          onClose={() => removeWindow(win.id)}
          onMinimize={() => minimizeWindow(win.id)}
          onMaximize={() => toggleMaximize(win.id)}
        />

        {/* Title text */}
        <span
          className="text-[13px] font-normal select-none pointer-events-none"
          style={{ color: win.isFocused ? '#333333' : '#999999' }}
          data-testid="window-title"
        >
          {win.title}
        </span>
      </div>

      {/* ---- Content area ---- */}
      <div
        className="flex-1 overflow-auto"
        style={{
          background: 'var(--bg-window)',
        }}
      >
        {children}
      </div>

      {/* ---- Resize handles (transparent, positioned on edges/corners) ---- */}
      {(['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw'] as ResizeDirection[]).map((dir) => (
        <ResizeHandle
          key={dir}
          direction={dir}
          onMouseDown={onResizeStart(dir)}
        />
      ))}
    </div>
  )
}

/* ---- Resize handle (transparent, positioned absolutely) ---- */

interface ResizeHandleProps {
  direction: ResizeDirection
  onMouseDown: (e: React.MouseEvent) => void
}

function ResizeHandle({ direction, onMouseDown }: ResizeHandleProps) {
  const size = RESIZE_HANDLE_SIZE
  const style: React.CSSProperties = {
    position: 'absolute',
    zIndex: 10,
    cursor: cursorMap[direction],
  }

  switch (direction) {
    case 'n':
      Object.assign(style, { top: 0, left: size, right: size, height: size })
      break
    case 's':
      Object.assign(style, { bottom: 0, left: size, right: size, height: size })
      break
    case 'e':
      Object.assign(style, { top: size, right: 0, bottom: size, width: size })
      break
    case 'w':
      Object.assign(style, { top: size, left: 0, bottom: size, width: size })
      break
    case 'nw':
      Object.assign(style, { top: 0, left: 0, width: size, height: size })
      break
    case 'ne':
      Object.assign(style, { top: 0, right: 0, width: size, height: size })
      break
    case 'sw':
      Object.assign(style, { bottom: 0, left: 0, width: size, height: size })
      break
    case 'se':
      Object.assign(style, { bottom: 0, right: 0, width: size, height: size })
      break
  }

  return (
    <div
      data-testid={`resize-${direction}`}
      style={style}
      onMouseDown={onMouseDown}
    />
  )
}
