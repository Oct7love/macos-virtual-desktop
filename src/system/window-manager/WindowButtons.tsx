import { useState } from 'react'

/**
 * WindowButtons — Red / Yellow / Green traffic-light buttons
 *
 * Spec (frontend_guideline.md §4.2):
 *   - 12px × 12px circles
 *   - Spacing: 8px horizontal
 *   - Distance from left: 12px
 *   - Distance from top: 13px (vertically centered in 38px titlebar)
 *   - Colors: #FF5F57 / #FEBC2E / #28C840
 *   - Inactive: all gray #D5D5D5
 *   - Hover: show icon (× − ↗), 8px, rgba(0,0,0,0.5)
 */

interface WindowButtonsProps {
  isActive: boolean
  onClose: () => void
  onMinimize: () => void
  onMaximize: () => void
}

export function WindowButtons({ isActive, onClose, onMinimize, onMaximize }: WindowButtonsProps) {
  const [hoveredBtn, setHoveredBtn] = useState<string | null>(null)

  const baseColor = isActive ? undefined : 'var(--btn-inactive)'

  const buttons = [
    { id: 'close', color: 'var(--btn-close)', icon: '×', action: onClose },
    { id: 'minimize', color: 'var(--btn-minimize)', icon: '−', action: onMinimize },
    { id: 'maximize', color: 'var(--btn-maximize)', icon: '↗', action: onMaximize },
  ]

  return (
    <div
      className="flex items-center gap-2 absolute"
      style={{ left: 12, top: 13 }}
      data-testid="window-buttons"
    >
      {buttons.map((btn) => (
        <button
          key={btn.id}
          data-testid={`window-btn-${btn.id}`}
          onClick={(e) => {
            e.stopPropagation()
            btn.action()
          }}
          onMouseEnter={() => setHoveredBtn(btn.id)}
          onMouseLeave={() => setHoveredBtn(null)}
          className="flex items-center justify-center border-none outline-none cursor-default"
          style={{
            width: 12,
            height: 12,
            borderRadius: '50%',
            background: baseColor ?? btn.color,
            transition: 'background 0.1s',
            fontSize: '8px',
            lineHeight: 1,
            color: 'rgba(0,0,0,0.5)',
            padding: 0,
          }}
          aria-label={btn.id}
        >
          {hoveredBtn === btn.id && isActive ? btn.icon : null}
        </button>
      ))}
    </div>
  )
}
