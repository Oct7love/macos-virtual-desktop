import { useState } from 'react'

/**
 * FolderIcon — Single folder/file icon for Finder
 *
 * Visual spec (macOS-like):
 *   - Icon: 64px × 64px emoji/SVG container
 *   - Label: 12px, centered below icon
 *   - Click: blue highlight background + slight scale
 *   - Double-click: (future — open folder)
 */

interface FolderIconProps {
  /** Emoji or text icon */
  icon: string
  /** Display name */
  name: string
  /** Unique key for test-id */
  testId?: string
  /** Optional click handler */
  onClick?: () => void
}

export function FolderIcon({ icon, name, testId, onClick }: FolderIconProps) {
  const [isSelected, setIsSelected] = useState(false)

  return (
    <div
      data-testid={testId ?? `folder-icon-${name.toLowerCase().replace(/\s+/g, '-')}`}
      className={`
        flex flex-col items-center gap-1.5 p-2 rounded-lg cursor-default select-none
        transition-all duration-100
        ${isSelected ? 'bg-blue-500/15 ring-1 ring-blue-400/30' : 'hover:bg-gray-100'}
      `}
      style={{ width: 90 }}
      onClick={(e) => {
        e.stopPropagation()
        setIsSelected(!isSelected)
        onClick?.()
      }}
      onMouseDown={(e) => e.stopPropagation()}
    >
      {/* Icon container */}
      <div
        className={`
          flex items-center justify-center rounded-xl
          transition-transform duration-100
          ${isSelected ? 'scale-105' : ''}
        `}
        style={{
          width: 64,
          height: 64,
          fontSize: 42,
          lineHeight: 1,
        }}
      >
        {icon}
      </div>

      {/* Label */}
      <span
        className={`
          text-[12px] leading-tight text-center max-w-full truncate
          ${isSelected ? 'text-blue-600 font-medium' : 'text-gray-700'}
        `}
        style={{
          textShadow: isSelected ? 'none' : '0 0 0 transparent',
        }}
      >
        {name}
      </span>
    </div>
  )
}
