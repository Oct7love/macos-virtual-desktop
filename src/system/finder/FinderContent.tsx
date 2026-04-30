import { useState } from 'react'
import { FinderMenuBar } from './FinderMenuBar'
import { FolderIcon } from './FolderIcon'

/**
 * FinderContent — Main Finder window body
 *
 * Layout:
 *   ┌──────────────────────────────────────┐
 *   │ FinderMenuBar (File, Edit, View...)  │ 32px
 *   ├────────┬─────────────────────────────┤
 *   │        │ Toolbar (view toggle, nav)  │ 36px
 *   │ Side-  ├─────────────────────────────┤
 *   │ bar    │                             │
 *   │        │ File Grid / List            │ flex-1
 *   │ 160px  │                             │
 *   │        │                             │
 *   ├────────┴─────────────────────────────┤
 *   │ Status bar                           │ 22px
 *   └──────────────────────────────────────┘
 */

/** Sidebar favorite items */
const SIDEBAR_ITEMS = [
  { id: 'favorites', label: 'Favorites', type: 'header' as const },
  { id: 'recents', label: 'Recents', icon: '🕐', type: 'item' as const },
  { id: 'applications', label: 'Applications', icon: '📦', type: 'item' as const },
  { id: 'desktop', label: 'Desktop', icon: '🖥️', type: 'item' as const },
  { id: 'documents', label: 'Documents', icon: '📄', type: 'item' as const },
  { id: 'downloads', label: 'Downloads', icon: '⬇️', type: 'item' as const },
  { id: 'tags', label: 'Tags', type: 'header' as const },
  { id: 'tag-red', label: 'Red', icon: '🔴', type: 'tag' as const },
  { id: 'tag-blue', label: 'Blue', icon: '🔵', type: 'tag' as const },
  { id: 'tag-green', label: 'Green', icon: '🟢', type: 'tag' as const },
]

/** File grid items for the "Documents" folder */
const FOLDER_ITEMS = [
  { id: 'documents', icon: '📁', name: 'Documents' },
  { id: 'downloads', icon: '📥', name: 'Downloads' },
  { id: 'applications', icon: '📦', name: 'Applications' },
]

type ViewMode = 'icons' | 'list'

export function FinderContent() {
  const [viewMode, setViewMode] = useState<ViewMode>('icons')
  const [selectedSidebar, setSelectedSidebar] = useState('documents')

  return (
    <div className="flex flex-col h-full" data-testid="finder-content" onMouseDown={(e) => e.stopPropagation()}>
      {/* Menu bar */}
      <FinderMenuBar />

      <div className="flex flex-1 overflow-hidden">
        {/* ---- Sidebar ---- */}
        <div
          data-testid="finder-sidebar"
          className="shrink-0 overflow-y-auto py-2"
          style={{
            width: 160,
            background: '#F5F5F7',
            borderRight: '1px solid rgba(0,0,0,0.08)',
          }}
        >
          {SIDEBAR_ITEMS.map((item) =>
            item.type === 'header' ? (
              <div
                key={item.id}
                data-testid={`finder-sidebar-header-${item.id}`}
                className="px-4 py-1.5 text-[11px] font-semibold text-gray-400 uppercase tracking-wide"
              >
                {item.label}
              </div>
            ) : (
              <button
                key={item.id}
                data-testid={`finder-sidebar-item-${item.id}`}
                className={`
                  w-full flex items-center gap-2 px-4 py-1 text-[13px]
                  cursor-default border-none outline-none
                  transition-colors duration-75
                  ${selectedSidebar === item.id
                    ? 'bg-blue-500/10 text-blue-600'
                    : 'text-gray-700 hover:bg-gray-200/50'}
                `}
                onClick={(e) => {
                  e.stopPropagation()
                  setSelectedSidebar(item.id)
                }}
                onMouseDown={(e) => e.stopPropagation()}
              >
                <span className="text-[14px]">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ),
          )}
        </div>

        {/* ---- Main content area ---- */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Toolbar */}
          <div
            data-testid="finder-toolbar"
            className="flex items-center justify-between px-3 shrink-0"
            style={{
              height: 36,
              background: '#FAFAFA',
              borderBottom: '1px solid rgba(0,0,0,0.06)',
            }}
            onMouseDown={(e) => e.stopPropagation()}
          >
            {/* Navigation arrows (disabled) */}
            <div className="flex items-center gap-1">
              <NavButton direction="back" disabled />
              <NavButton direction="forward" disabled />
            </div>

            {/* Breadcrumb */}
            <span className="text-[13px] font-medium text-gray-600">
              {SIDEBAR_ITEMS.find((i) => i.id === selectedSidebar)?.label ?? 'Finder'}
            </span>

            {/* View mode toggle */}
            <div
              className="flex items-center rounded-md overflow-hidden"
              style={{ border: '1px solid rgba(0,0,0,0.12)' }}
            >
              <ViewButton
                mode="icons"
                active={viewMode === 'icons'}
                onClick={() => setViewMode('icons')}
              />
              <ViewButton
                mode="list"
                active={viewMode === 'list'}
                onClick={() => setViewMode('list')}
              />
            </div>
          </div>

          {/* File grid / list */}
          <div
            data-testid="finder-file-area"
            className="flex-1 overflow-auto p-4"
            style={{ background: '#FFFFFF' }}
            onMouseDown={(e) => e.stopPropagation()}
          >
            {viewMode === 'icons' ? (
              <div className="flex flex-wrap gap-2" data-testid="finder-icon-view">
                {FOLDER_ITEMS.map((folder) => (
                  <FolderIcon
                    key={folder.id}
                    icon={folder.icon}
                    name={folder.name}
                    testId={`finder-folder-${folder.id}`}
                  />
                ))}
              </div>
            ) : (
              <div data-testid="finder-list-view">
                {/* List header */}
                <div
                  className="flex items-center px-2 py-1 text-[11px] font-semibold text-gray-400 uppercase tracking-wide border-b border-gray-200"
                  onMouseDown={(e) => e.stopPropagation()}
                >
                  <span className="flex-1">Name</span>
                  <span className="w-24 text-right">Kind</span>
                  <span className="w-28 text-right">Date Modified</span>
                </div>
                {/* List rows */}
                {FOLDER_ITEMS.map((folder) => (
                  <FolderListRow key={folder.id} icon={folder.icon} name={folder.name} testId={`finder-list-${folder.id}`} />
                ))}
              </div>
            )}
          </div>

          {/* Status bar */}
          <div
            data-testid="finder-status-bar"
            className="flex items-center justify-between px-3 shrink-0"
            style={{
              height: 22,
              background: '#F6F6F6',
              borderTop: '1px solid rgba(0,0,0,0.06)',
              fontSize: 11,
              color: '#86868B',
            }}
          >
            <span>{FOLDER_ITEMS.length} items</span>
            <span>120.5 GB available</span>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---- Sub-components ---- */

function NavButton({ direction, disabled }: { direction: 'back' | 'forward'; disabled?: boolean }) {
  return (
    <button
      data-testid={`finder-nav-${direction}`}
      className={`
        flex items-center justify-center w-6 h-6 rounded border-none outline-none
        ${disabled ? 'text-gray-300 cursor-default' : 'text-gray-600 hover:bg-gray-200 cursor-default'}
      `}
      disabled={disabled}
      onMouseDown={(e) => e.stopPropagation()}
    >
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {direction === 'back' ? (
          <polyline points="8,2 4,6 8,10" />
        ) : (
          <polyline points="4,2 8,6 4,10" />
        )}
      </svg>
    </button>
  )
}

function ViewButton({ mode, active, onClick }: { mode: ViewMode; active: boolean; onClick: () => void }) {
  return (
    <button
      data-testid={`finder-view-${mode}`}
      className={`
        flex items-center justify-center w-7 h-6 border-none outline-none cursor-default
        transition-colors duration-75
        ${active ? 'bg-gray-200 text-gray-800' : 'bg-white text-gray-400 hover:bg-gray-100'}
      `}
      onClick={(e) => {
        e.stopPropagation()
        onClick()
      }}
      onMouseDown={(e) => e.stopPropagation()}
    >
      {mode === 'icons' ? (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
          <rect x="1" y="1" width="5" height="5" rx="1" />
          <rect x="8" y="1" width="5" height="5" rx="1" />
          <rect x="1" y="8" width="5" height="5" rx="1" />
          <rect x="8" y="8" width="5" height="5" rx="1" />
        </svg>
      ) : (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
          <rect x="1" y="1" width="12" height="2.5" rx="0.5" />
          <rect x="1" y="5" width="12" height="2.5" rx="0.5" />
          <rect x="1" y="9" width="12" height="2.5" rx="0.5" />
        </svg>
      )}
    </button>
  )
}

function FolderListRow({ icon, name, testId }: { icon: string; name: string; testId: string }) {
  const [isSelected, setIsSelected] = useState(false)

  return (
    <div
      data-testid={testId}
      className={`
        flex items-center px-2 py-1.5 text-[13px] cursor-default rounded-sm
        transition-colors duration-75
        ${isSelected ? 'bg-blue-500/10 text-blue-600' : 'text-gray-700 hover:bg-gray-50'}
      `}
      onClick={(e) => {
        e.stopPropagation()
        setIsSelected(!isSelected)
      }}
      onMouseDown={(e) => e.stopPropagation()}
    >
      <span className="flex-1 flex items-center gap-2">
        <span className="text-[16px]">{icon}</span>
        <span>{name}</span>
      </span>
      <span className="w-24 text-right text-[12px] text-gray-400">Folder</span>
      <span className="w-28 text-right text-[12px] text-gray-400">Today</span>
    </div>
  )
}
