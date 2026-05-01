import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent, act } from '@testing-library/react'
import { useWindowStore } from '@system/window-manager/useWindowStore'
import { FinderContent } from './FinderContent'
import { FinderMenuBar } from './FinderMenuBar'
import { FolderIcon } from './FolderIcon'
import { WindowManager } from '@system/window-manager/WindowManager'

beforeEach(() => {
  useWindowStore.setState({ windows: [], activeWindowId: null })
})

/* ============================================================
 * FolderIcon — Component Tests
 * ============================================================ */

describe('FolderIcon', () => {
  it('renders icon and name', () => {
    render(<FolderIcon icon="📁" name="Documents" />)
    expect(screen.getByText('📁')).toBeInTheDocument()
    expect(screen.getByText('Documents')).toBeInTheDocument()
  })

  it('renders with custom testId', () => {
    render(<FolderIcon icon="📁" name="Docs" testId="custom-id" />)
    expect(screen.getByTestId('custom-id')).toBeInTheDocument()
  })

  it('applies selected style on click', () => {
    render(<FolderIcon icon="📁" name="Documents" />)
    const icon = screen.getByText('Documents').closest('[data-testid]')!
    fireEvent.click(icon)
    // After click, the element should have the selected background class
    expect(icon.className).toContain('bg-blue-500')
  })

  it('calls onClick handler when clicked', () => {
    const onClick = vi.fn()
    render(<FolderIcon icon="📁" name="Documents" onClick={onClick} />)
    const icon = screen.getByText('Documents').closest('[data-testid]')!
    fireEvent.click(icon)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('toggles selection on multiple clicks', () => {
    render(<FolderIcon icon="📁" name="Documents" />)
    const icon = screen.getByText('Documents').closest('[data-testid]')!

    fireEvent.click(icon)
    expect(icon.className).toContain('bg-blue-500')

    fireEvent.click(icon)
    expect(icon.className).not.toContain('bg-blue-500')
  })
})

/* ============================================================
 * FinderMenuBar — Component Tests
 * ============================================================ */

describe('FinderMenuBar', () => {
  it('renders all menu items', () => {
    render(<FinderMenuBar />)
    expect(screen.getByTestId('finder-menu-file')).toBeInTheDocument()
    expect(screen.getByTestId('finder-menu-edit')).toBeInTheDocument()
    expect(screen.getByTestId('finder-menu-view')).toBeInTheDocument()
    expect(screen.getByTestId('finder-menu-go')).toBeInTheDocument()
    expect(screen.getByTestId('finder-menu-help')).toBeInTheDocument()
  })

  it('opens File dropdown on click', () => {
    render(<FinderMenuBar />)
    fireEvent.mouseDown(screen.getByTestId('finder-menu-file'))
    expect(screen.getByTestId('finder-dropdown-file')).toBeInTheDocument()
    expect(screen.getByTestId('finder-menu-item-close-window')).toBeInTheDocument()
  })

  it('opens Edit dropdown on click', () => {
    render(<FinderMenuBar />)
    fireEvent.mouseDown(screen.getByTestId('finder-menu-edit'))
    expect(screen.getByTestId('finder-dropdown-edit')).toBeInTheDocument()
    expect(screen.getByTestId('finder-menu-item-copy')).toBeInTheDocument()
    expect(screen.getByTestId('finder-menu-item-paste')).toBeInTheDocument()
  })

  it('opens View dropdown on click', () => {
    render(<FinderMenuBar />)
    fireEvent.mouseDown(screen.getByTestId('finder-menu-view'))
    expect(screen.getByTestId('finder-dropdown-view')).toBeInTheDocument()
    expect(screen.getByTestId('finder-menu-item-as-icons')).toBeInTheDocument()
    expect(screen.getByTestId('finder-menu-item-as-list')).toBeInTheDocument()
  })

  it('switches menu on hover while one is open', () => {
    render(<FinderMenuBar />)
    fireEvent.mouseDown(screen.getByTestId('finder-menu-file'))
    expect(screen.getByTestId('finder-dropdown-file')).toBeInTheDocument()

    // Hover over Edit while File is open
    fireEvent.mouseEnter(screen.getByTestId('finder-menu-edit'))
    expect(screen.getByTestId('finder-dropdown-edit')).toBeInTheDocument()
  })

  it('closes dropdown when clicking an item', () => {
    render(<FinderMenuBar />)
    fireEvent.mouseDown(screen.getByTestId('finder-menu-file'))
    fireEvent.click(screen.getByTestId('finder-menu-item-close-window'))
    expect(screen.queryByTestId('finder-dropdown-file')).not.toBeInTheDocument()
  })

  it('shows keyboard shortcuts', () => {
    render(<FinderMenuBar />)
    fireEvent.mouseDown(screen.getByTestId('finder-menu-file'))
    expect(screen.getByText('⌘W')).toBeInTheDocument()
  })
})

/* ============================================================
 * FinderContent — Component Tests
 * ============================================================ */

describe('FinderContent', () => {
  it('renders the Finder content layout', () => {
    render(<FinderContent />)
    expect(screen.getByTestId('finder-content')).toBeInTheDocument()
    expect(screen.getByTestId('finder-sidebar')).toBeInTheDocument()
    expect(screen.getByTestId('finder-toolbar')).toBeInTheDocument()
    expect(screen.getByTestId('finder-file-area')).toBeInTheDocument()
    expect(screen.getByTestId('finder-status-bar')).toBeInTheDocument()
  })

  it('renders the Finder menu bar', () => {
    render(<FinderContent />)
    expect(screen.getByTestId('finder-menu-bar')).toBeInTheDocument()
  })

  it('renders sidebar with favorites', () => {
    render(<FinderContent />)
    expect(screen.getByTestId('finder-sidebar-header-favorites')).toBeInTheDocument()
    expect(screen.getByTestId('finder-sidebar-item-documents')).toBeInTheDocument()
    expect(screen.getByTestId('finder-sidebar-item-downloads')).toBeInTheDocument()
    expect(screen.getByTestId('finder-sidebar-item-applications')).toBeInTheDocument()
  })

  it('renders sidebar tags section', () => {
    render(<FinderContent />)
    expect(screen.getByTestId('finder-sidebar-header-tags')).toBeInTheDocument()
    expect(screen.getByTestId('finder-sidebar-item-tag-red')).toBeInTheDocument()
    expect(screen.getByTestId('finder-sidebar-item-tag-blue')).toBeInTheDocument()
  })

  it('renders folder icons in icon view (default)', () => {
    render(<FinderContent />)
    expect(screen.getByTestId('finder-icon-view')).toBeInTheDocument()
    expect(screen.getByTestId('finder-folder-documents')).toBeInTheDocument()
    expect(screen.getByTestId('finder-folder-downloads')).toBeInTheDocument()
    expect(screen.getByTestId('finder-folder-applications')).toBeInTheDocument()
  })

  it('switches to list view when list button clicked', () => {
    render(<FinderContent />)
    fireEvent.click(screen.getByTestId('finder-view-list'))
    expect(screen.getByTestId('finder-list-view')).toBeInTheDocument()
    expect(screen.queryByTestId('finder-icon-view')).not.toBeInTheDocument()
  })

  it('switches back to icon view when icon button clicked', () => {
    render(<FinderContent />)
    fireEvent.click(screen.getByTestId('finder-view-list'))
    fireEvent.click(screen.getByTestId('finder-view-icons'))
    expect(screen.getByTestId('finder-icon-view')).toBeInTheDocument()
  })

  it('shows list view rows with correct data', () => {
    render(<FinderContent />)
    fireEvent.click(screen.getByTestId('finder-view-list'))
    expect(screen.getByTestId('finder-list-documents')).toBeInTheDocument()
    expect(screen.getByTestId('finder-list-downloads')).toBeInTheDocument()
    expect(screen.getByTestId('finder-list-applications')).toBeInTheDocument()
  })

  it('renders status bar with item count', () => {
    render(<FinderContent />)
    expect(screen.getByText('3 items')).toBeInTheDocument()
    expect(screen.getByText('120.5 GB available')).toBeInTheDocument()
  })

  it('renders navigation arrows (disabled)', () => {
    render(<FinderContent />)
    const backBtn = screen.getByTestId('finder-nav-back')
    const fwdBtn = screen.getByTestId('finder-nav-forward')
    expect(backBtn).toBeDisabled()
    expect(fwdBtn).toBeDisabled()
  })

  it('renders view mode toggle buttons', () => {
    render(<FinderContent />)
    expect(screen.getByTestId('finder-view-icons')).toBeInTheDocument()
    expect(screen.getByTestId('finder-view-list')).toBeInTheDocument()
  })

  it('updates breadcrumb when sidebar item clicked', () => {
    render(<FinderContent />)
    // Default is "Documents"
    expect(screen.getByText('Documents', { selector: '[data-testid="finder-toolbar"] span' })).toBeInTheDocument()

    // Click Downloads
    fireEvent.click(screen.getByTestId('finder-sidebar-item-downloads'))
    expect(screen.getByText('Downloads', { selector: '[data-testid="finder-toolbar"] span' })).toBeInTheDocument()
  })

  it('highlights selected sidebar item', () => {
    render(<FinderContent />)
    const docsItem = screen.getByTestId('finder-sidebar-item-documents')
    expect(docsItem.className).toContain('text-blue-600')

    fireEvent.click(screen.getByTestId('finder-sidebar-item-downloads'))
    expect(screen.getByTestId('finder-sidebar-item-downloads').className).toContain('text-blue-600')
  })
})

/* ============================================================
 * WindowManager + Finder — Integration Tests
 * ============================================================ */

describe('WindowManager + Finder integration', () => {
  it('renders FinderContent for finder windows', () => {
    act(() => {
      useWindowStore.getState().createWindow({ appId: 'finder', title: 'Finder' })
    })

    render(<WindowManager />)
    expect(screen.getByTestId('finder-content')).toBeInTheDocument()
    expect(screen.queryByTestId('placeholder-content')).not.toBeInTheDocument()
  })

  it('renders placeholder for unknown apps', () => {
    act(() => {
      useWindowStore.getState().createWindow({ appId: 'unknown-app', title: 'Unknown' })
    })

    render(<WindowManager />)
    expect(screen.getByTestId('placeholder-content')).toBeInTheDocument()
  })

  it('finder window can be minimized and restored via store', () => {
    let winId!: string
    act(() => {
      winId = useWindowStore.getState().createWindow({ appId: 'finder', title: 'Finder' })
    })

    const { rerender } = render(<WindowManager />)
    expect(screen.getByTestId('finder-content')).toBeInTheDocument()

    // Minimize
    act(() => {
      useWindowStore.getState().minimizeWindow(winId)
    })
    rerender(<WindowManager />)
    expect(screen.queryByTestId('finder-content')).not.toBeInTheDocument()

    // Restore
    act(() => {
      useWindowStore.getState().restoreWindow(winId)
    })
    rerender(<WindowManager />)
    expect(screen.getByTestId('finder-content')).toBeInTheDocument()
  })

  it('finder window close removes it from store', () => {
    act(() => {
      useWindowStore.getState().createWindow({ appId: 'finder', title: 'Finder' })
    })

    expect(useWindowStore.getState().windows).toHaveLength(1)

    act(() => {
      useWindowStore.getState().removeWindow(useWindowStore.getState().windows[0].id)
    })

    expect(useWindowStore.getState().windows).toHaveLength(0)
  })

  it('dock can create a finder window', () => {
    // Simulate what Dock does when clicking Finder
    act(() => {
      useWindowStore.getState().createWindow({ appId: 'finder', title: 'Finder' })
    })

    const state = useWindowStore.getState()
    expect(state.windows).toHaveLength(1)
    expect(state.windows[0].appId).toBe('finder')
    expect(state.windows[0].title).toBe('Finder')
    expect(state.isAppRunning('finder')).toBe(true)
  })
})
