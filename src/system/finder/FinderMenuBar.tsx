import { useState, useRef, useEffect } from 'react'

/**
 * FinderMenuBar — In-window menu bar for Finder
 *
 * Positioned below the Window titlebar.
 * Contains: File, Edit, View menus with dropdown items.
 *
 * Visual:
 *   - Height: 32px
 *   - Background: #F6F6F6 with subtle bottom border
 *   - Menu items: 13px, horizontal, hover highlight
 *   - Dropdown: glass background, rounded, shadow
 */

interface MenuItem {
  label: string
  items: { label: string; shortcut?: string; disabled?: boolean }[]
}

const MENU_ITEMS: MenuItem[] = [
  {
    label: 'File',
    items: [
      { label: 'New Finder Window', shortcut: '⌘N' },
      { label: 'New Folder', shortcut: '⇧⌘N' },
      { label: 'separator' as unknown as string },
      { label: 'Close Window', shortcut: '⌘W' },
    ],
  },
  {
    label: 'Edit',
    items: [
      { label: 'Undo', shortcut: '⌘Z' },
      { label: 'Redo', shortcut: '⇧⌘Z' },
      { label: 'separator' as unknown as string },
      { label: 'Cut', shortcut: '⌘X' },
      { label: 'Copy', shortcut: '⌘C' },
      { label: 'Paste', shortcut: '⌘V' },
      { label: 'Select All', shortcut: '⌘A' },
    ],
  },
  {
    label: 'View',
    items: [
      { label: 'as Icons', shortcut: '⌘1' },
      { label: 'as List', shortcut: '⌘2' },
      { label: 'as Columns', shortcut: '⌘3' },
      { label: 'separator' as unknown as string },
      { label: 'Show Path Bar' },
      { label: 'Show Status Bar' },
    ],
  },
  {
    label: 'Go',
    items: [
      { label: 'Back', shortcut: '⌘[', disabled: true },
      { label: 'Forward', shortcut: '⌘]', disabled: true },
      { label: 'separator' as unknown as string },
      { label: 'Computer', shortcut: '⇧⌘C' },
      { label: 'Home', shortcut: '⇧⌘H' },
      { label: 'Desktop', shortcut: '⇧⌘D' },
      { label: 'Downloads', shortcut: '⌥⌘L' },
      { label: 'Applications', shortcut: '⇧⌘A' },
    ],
  },
  {
    label: 'Help',
    items: [
      { label: 'Virtual Desktop Help' },
    ],
  },
]

export function FinderMenuBar() {
  const [openMenu, setOpenMenu] = useState<number | null>(null)
  const menuBarRef = useRef<HTMLDivElement>(null)

  // Close menu on outside click
  useEffect(() => {
    if (openMenu === null) return
    const handler = (e: MouseEvent) => {
      if (menuBarRef.current && !menuBarRef.current.contains(e.target as Node)) {
        setOpenMenu(null)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [openMenu])

  return (
    <div
      ref={menuBarRef}
      data-testid="finder-menu-bar"
      className="flex items-center shrink-0 select-none"
      style={{
        height: 32,
        background: '#F6F6F6',
        borderBottom: '1px solid rgba(0,0,0,0.1)',
        paddingLeft: 8,
        gap: 0,
      }}
      onMouseDown={(e) => e.stopPropagation()}
    >
      {MENU_ITEMS.map((menu, idx) => (
        <div key={menu.label} className="relative">
          <button
            data-testid={`finder-menu-${menu.label.toLowerCase()}`}
            className={`
              px-3 py-1 text-[13px] rounded-sm cursor-default border-none outline-none
              transition-colors duration-75
              ${openMenu === idx ? 'bg-blue-500 text-white' : 'text-gray-700 hover:bg-gray-200/60'}
            `}
            onMouseDown={(e) => {
              e.stopPropagation()
              setOpenMenu(openMenu === idx ? null : idx)
            }}
            onMouseEnter={() => {
              if (openMenu !== null) setOpenMenu(idx)
            }}
          >
            {menu.label}
          </button>

          {/* Dropdown */}
          {openMenu === idx && (
            <div
              data-testid={`finder-dropdown-${menu.label.toLowerCase()}`}
              className="absolute top-full left-0 mt-0.5 py-1 rounded-md min-w-[200px] z-50"
              style={{
                background: 'rgba(255,255,255,0.95)',
                backdropFilter: 'blur(20px) saturate(180%)',
                boxShadow: '0 6px 20px rgba(0,0,0,0.15), 0 0 0 0.5px rgba(0,0,0,0.08)',
              }}
            >
              {menu.items.map((item, itemIdx) =>
                item.label === 'separator' ? (
                  <div
                    key={itemIdx}
                    className="my-1 mx-2 border-t border-gray-200"
                  />
                ) : (
                  <button
                    key={item.label}
                    data-testid={`finder-menu-item-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                    className={`
                      w-full flex items-center justify-between px-3 py-1 text-[13px]
                      cursor-default border-none outline-none bg-transparent
                      ${item.disabled ? 'text-gray-300' : 'text-gray-700 hover:bg-blue-500 hover:text-white'}
                    `}
                    disabled={item.disabled}
                    onClick={() => setOpenMenu(null)}
                  >
                    <span>{item.label}</span>
                    {item.shortcut && (
                      <span className="ml-6 text-[12px] opacity-60">{item.shortcut}</span>
                    )}
                  </button>
                ),
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
