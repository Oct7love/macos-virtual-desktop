import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent, act } from '@testing-library/react'
import { useWindowStore } from './useWindowStore'
import { Window } from './Window'
import { WindowButtons } from './WindowButtons'
import { WindowManager } from './WindowManager'

// Reset store between tests
beforeEach(() => {
  useWindowStore.setState({ windows: [], activeWindowId: null })
})

/* ============================================================
 * useWindowStore — Unit Tests
 * ============================================================ */

describe('useWindowStore', () => {
  it('creates a window with correct defaults', () => {
    let id!: string
    act(() => {
      id = useWindowStore.getState().createWindow({ appId: 'finder', title: 'Finder' })
    })

    const state = useWindowStore.getState()
    expect(state.windows).toHaveLength(1)

    const win = state.windows[0]
    expect(win.id).toBe(id)
    expect(win.appId).toBe('finder')
    expect(win.title).toBe('Finder')
    expect(win.isFocused).toBe(true)
    expect(win.isMinimized).toBe(false)
    expect(win.isMaximized).toBe(false)
    expect(win.zIndex).toBeGreaterThan(0)
    expect(state.activeWindowId).toBe(id)
  })

  it('creates a window with custom size and position', () => {
    act(() => {
      useWindowStore.getState().createWindow({
        appId: 'notes',
        title: 'Notes',
        position: { x: 100, y: 100 },
        size: { width: 600, height: 400 },
      })
    })

    const win = useWindowStore.getState().windows[0]
    expect(win.position).toEqual({ x: 100, y: 100 })
    expect(win.size).toEqual({ width: 600, height: 400 })
  })

  it('removes a window', () => {
    let id!: string
    act(() => {
      id = useWindowStore.getState().createWindow({ appId: 'finder', title: 'Finder' })
    })

    act(() => {
      useWindowStore.getState().removeWindow(id)
    })

    expect(useWindowStore.getState().windows).toHaveLength(0)
    expect(useWindowStore.getState().activeWindowId).toBeNull()
  })

  it('focuses a window and updates z-index', () => {
    let id1!: string
    let id2!: string
    act(() => {
      id1 = useWindowStore.getState().createWindow({ appId: 'finder', title: 'Finder' })
    })
    act(() => {
      id2 = useWindowStore.getState().createWindow({ appId: 'notes', title: 'Notes' })
    })

    // id2 is currently focused
    expect(useWindowStore.getState().activeWindowId).toBe(id2)

    // Focus id1
    act(() => {
      useWindowStore.getState().focusWindow(id1)
    })

    const state = useWindowStore.getState()
    expect(state.activeWindowId).toBe(id1)
    const win1 = state.windows.find((w) => w.id === id1)!
    const win2 = state.windows.find((w) => w.id === id2)!
    expect(win1.isFocused).toBe(true)
    expect(win2.isFocused).toBe(false)
    expect(win1.zIndex).toBeGreaterThan(win2.zIndex)
  })

  it('moves a window', () => {
    let id!: string
    act(() => {
      id = useWindowStore.getState().createWindow({ appId: 'finder', title: 'Finder' })
    })

    act(() => {
      useWindowStore.getState().moveWindow(id, { x: 200, y: 300 })
    })

    expect(useWindowStore.getState().windows[0].position).toEqual({ x: 200, y: 300 })
  })

  it('resizes a window respecting min size', () => {
    let id!: string
    act(() => {
      id = useWindowStore.getState().createWindow({
        appId: 'finder',
        title: 'Finder',
        minSize: { width: 400, height: 300 },
      })
    })

    // Try to resize below minimum
    act(() => {
      useWindowStore.getState().resizeWindow(id, { width: 200, height: 100 })
    })

    const win = useWindowStore.getState().windows[0]
    expect(win.size).toEqual({ width: 400, height: 300 })

    // Resize above minimum
    act(() => {
      useWindowStore.getState().resizeWindow(id, { width: 900, height: 600 })
    })

    expect(useWindowStore.getState().windows[0].size).toEqual({ width: 900, height: 600 })
  })

  it('minimizes a window', () => {
    let id!: string
    act(() => {
      id = useWindowStore.getState().createWindow({ appId: 'finder', title: 'Finder' })
    })

    act(() => {
      useWindowStore.getState().minimizeWindow(id)
    })

    const win = useWindowStore.getState().windows[0]
    expect(win.isMinimized).toBe(true)
    expect(win.isFocused).toBe(false)
    expect(useWindowStore.getState().activeWindowId).toBeNull()
  })

  it('restores a minimized window', () => {
    let id!: string
    act(() => {
      id = useWindowStore.getState().createWindow({ appId: 'finder', title: 'Finder' })
    })

    act(() => {
      useWindowStore.getState().minimizeWindow(id)
    })

    act(() => {
      useWindowStore.getState().restoreWindow(id)
    })

    const win = useWindowStore.getState().windows[0]
    expect(win.isMinimized).toBe(false)
    expect(win.isFocused).toBe(true)
    expect(useWindowStore.getState().activeWindowId).toBe(id)
  })

  it('toggles maximize', () => {
    let id!: string
    act(() => {
      id = useWindowStore.getState().createWindow({ appId: 'finder', title: 'Finder' })
    })

    // Maximize
    act(() => {
      useWindowStore.getState().toggleMaximize(id)
    })

    let win = useWindowStore.getState().windows[0]
    expect(win.isMaximized).toBe(true)

    // Restore
    act(() => {
      useWindowStore.getState().toggleMaximize(id)
    })

    win = useWindowStore.getState().windows[0]
    expect(win.isMaximized).toBe(false)
  })

  it('getWindowsByApp returns correct windows', () => {
    act(() => {
      useWindowStore.getState().createWindow({ appId: 'finder', title: 'Finder 1' })
      useWindowStore.getState().createWindow({ appId: 'finder', title: 'Finder 2' })
      useWindowStore.getState().createWindow({ appId: 'notes', title: 'Notes' })
    })

    const finderWindows = useWindowStore.getState().getWindowsByApp('finder')
    expect(finderWindows).toHaveLength(2)

    const notesWindows = useWindowStore.getState().getWindowsByApp('notes')
    expect(notesWindows).toHaveLength(1)
  })

  it('isAppRunning returns correct state', () => {
    expect(useWindowStore.getState().isAppRunning('finder')).toBe(false)

    let id!: string
    act(() => {
      id = useWindowStore.getState().createWindow({ appId: 'finder', title: 'Finder' })
    })

    expect(useWindowStore.getState().isAppRunning('finder')).toBe(true)
    expect(useWindowStore.getState().isAppRunning('notes')).toBe(false)

    act(() => {
      useWindowStore.getState().removeWindow(id)
    })

    expect(useWindowStore.getState().isAppRunning('finder')).toBe(false)
  })

  it('focuses correct window after removing active window', () => {
    let id1!: string
    let id2!: string
    act(() => {
      id1 = useWindowStore.getState().createWindow({ appId: 'finder', title: 'Finder' })
      id2 = useWindowStore.getState().createWindow({ appId: 'notes', title: 'Notes' })
    })

    // id2 is active
    expect(useWindowStore.getState().activeWindowId).toBe(id2)

    // Remove active window
    act(() => {
      useWindowStore.getState().removeWindow(id2)
    })

    // id1 should become active
    expect(useWindowStore.getState().activeWindowId).toBe(id1)
  })

  it('handles multiple minimize/restore correctly', () => {
    let id1!: string
    let id2!: string
    act(() => {
      id1 = useWindowStore.getState().createWindow({ appId: 'finder', title: 'Finder' })
      id2 = useWindowStore.getState().createWindow({ appId: 'notes', title: 'Notes' })
    })

    // Minimize both
    act(() => {
      useWindowStore.getState().minimizeWindow(id2)
      useWindowStore.getState().minimizeWindow(id1)
    })

    expect(useWindowStore.getState().activeWindowId).toBeNull()

    // Restore first
    act(() => {
      useWindowStore.getState().restoreWindow(id1)
    })

    expect(useWindowStore.getState().activeWindowId).toBe(id1)
  })
})

/* ============================================================
 * WindowButtons — Component Tests
 * ============================================================ */

describe('WindowButtons', () => {
  it('renders three buttons', () => {
    render(
      <WindowButtons
        isActive={true}
        onClose={() => {}}
        onMinimize={() => {}}
        onMaximize={() => {}}
      />,
    )

    expect(screen.getByTestId('window-btn-close')).toBeInTheDocument()
    expect(screen.getByTestId('window-btn-minimize')).toBeInTheDocument()
    expect(screen.getByTestId('window-btn-maximize')).toBeInTheDocument()
  })

  it('calls onClose when close button clicked', () => {
    const onClose = vi.fn()
    render(
      <WindowButtons isActive={true} onClose={onClose} onMinimize={() => {}} onMaximize={() => {}} />,
    )

    fireEvent.click(screen.getByTestId('window-btn-close'))
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('calls onMinimize when minimize button clicked', () => {
    const onMinimize = vi.fn()
    render(
      <WindowButtons isActive={true} onClose={() => {}} onMinimize={onMinimize} onMaximize={() => {}} />,
    )

    fireEvent.click(screen.getByTestId('window-btn-minimize'))
    expect(onMinimize).toHaveBeenCalledTimes(1)
  })

  it('calls onMaximize when maximize button clicked', () => {
    const onMaximize = vi.fn()
    render(
      <WindowButtons isActive={true} onClose={() => {}} onMinimize={() => {}} onMaximize={onMaximize} />,
    )

    fireEvent.click(screen.getByTestId('window-btn-maximize'))
    expect(onMaximize).toHaveBeenCalledTimes(1)
  })

  it('shows gray buttons when inactive', () => {
    render(
      <WindowButtons isActive={false} onClose={() => {}} onMinimize={() => {}} onMaximize={() => {}} />,
    )

    const closeBtn = screen.getByTestId('window-btn-close')
    expect(closeBtn).toHaveStyle({ background: 'var(--btn-inactive)' })
  })
})

/* ============================================================
 * Window — Component Tests
 * ============================================================ */

describe('Window', () => {
  const mockWindow = {
    id: 'win-test-1',
    appId: 'finder',
    title: 'Finder',
    position: { x: 100, y: 100 },
    size: { width: 800, height: 500 },
    zIndex: 100,
    isFocused: true,
    isMinimized: false,
    isMaximized: false,
    minSize: { width: 400, height: 300 },
  }

  it('renders with correct title', () => {
    render(<Window window={mockWindow} />)
    expect(screen.getByTestId('window-title')).toHaveTextContent('Finder')
  })

  it('renders traffic-light buttons', () => {
    render(<Window window={mockWindow} />)
    expect(screen.getByTestId('window-buttons')).toBeInTheDocument()
  })

  it('renders resize handles (8 directions)', () => {
    render(<Window window={mockWindow} />)
    const directions = ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw']
    directions.forEach((dir) => {
      expect(screen.getByTestId(`resize-${dir}`)).toBeInTheDocument()
    })
  })

  it('applies correct position and size styles', () => {
    render(<Window window={mockWindow} />)
    const win = screen.getByTestId('window-win-test-1')
    expect(win).toHaveStyle({
      left: '100px',
      top: '100px',
      width: '800px',
      height: '500px',
    })
  })

  it('shows focused titlebar gradient when active', () => {
    render(<Window window={mockWindow} />)
    const titlebar = screen.getByTestId('window-titlebar')
    expect(titlebar).toHaveStyle({
      background: 'linear-gradient(180deg, #E8E8E8 0%, #D6D6D6 100%)',
    })
  })

  it('shows inactive titlebar when not focused', () => {
    render(<Window window={{ ...mockWindow, isFocused: false }} />)
    const titlebar = screen.getByTestId('window-titlebar')
    expect(titlebar).toHaveStyle({
      background: '#E8E8E8',
    })
  })

  it('renders children content', () => {
    render(
      <Window window={mockWindow}>
        <div>Custom Content</div>
      </Window>,
    )
    expect(screen.getByText('Custom Content')).toBeInTheDocument()
  })

  it('close button removes window from store', () => {
    act(() => {
      useWindowStore.setState({
        windows: [mockWindow],
        activeWindowId: mockWindow.id,
      })
    })

    render(<Window window={mockWindow} />)
    fireEvent.click(screen.getByTestId('window-btn-close'))

    expect(useWindowStore.getState().windows).toHaveLength(0)
  })

  it('minimize button minimizes window in store', () => {
    act(() => {
      useWindowStore.setState({
        windows: [mockWindow],
        activeWindowId: mockWindow.id,
      })
    })

    render(<Window window={mockWindow} />)
    fireEvent.click(screen.getByTestId('window-btn-minimize'))

    expect(useWindowStore.getState().windows[0].isMinimized).toBe(true)
  })
})

/* ============================================================
 * WindowManager — Component Tests
 * ============================================================ */

describe('WindowManager', () => {
  it('renders nothing when no windows', () => {
    render(<WindowManager />)
    expect(screen.queryByTestId('window-manager')).not.toBeInTheDocument()
  })

  it('renders visible windows', () => {
    act(() => {
      useWindowStore.setState({
        windows: [
          {
            id: 'win-1', appId: 'finder', title: 'Finder',
            position: { x: 50, y: 50 }, size: { width: 800, height: 500 },
            zIndex: 100, isFocused: true, isMinimized: false, isMaximized: false,
          },
        ],
        activeWindowId: 'win-1',
      })
    })

    render(<WindowManager />)
    expect(screen.getByTestId('window-manager')).toBeInTheDocument()
    expect(screen.getByTestId('window-win-1')).toBeInTheDocument()
  })

  it('does not render minimized windows', () => {
    act(() => {
      useWindowStore.setState({
        windows: [
          {
            id: 'win-1', appId: 'finder', title: 'Finder',
            position: { x: 50, y: 50 }, size: { width: 800, height: 500 },
            zIndex: 100, isFocused: true, isMinimized: true, isMaximized: false,
          },
          {
            id: 'win-2', appId: 'notes', title: 'Notes',
            position: { x: 150, y: 150 }, size: { width: 600, height: 400 },
            zIndex: 101, isFocused: false, isMinimized: false, isMaximized: false,
          },
        ],
        activeWindowId: 'win-2',
      })
    })

    render(<WindowManager />)
    expect(screen.queryByTestId('window-win-1')).not.toBeInTheDocument()
    expect(screen.getByTestId('window-win-2')).toBeInTheDocument()
  })

  it('renders multiple windows', () => {
    act(() => {
      useWindowStore.setState({
        windows: [
          {
            id: 'win-1', appId: 'finder', title: 'Finder',
            position: { x: 50, y: 50 }, size: { width: 800, height: 500 },
            zIndex: 100, isFocused: false, isMinimized: false, isMaximized: false,
          },
          {
            id: 'win-2', appId: 'notes', title: 'Notes',
            position: { x: 150, y: 150 }, size: { width: 600, height: 400 },
            zIndex: 101, isFocused: true, isMinimized: false, isMaximized: false,
          },
        ],
        activeWindowId: 'win-2',
      })
    })

    render(<WindowManager />)
    expect(screen.getByTestId('window-win-1')).toBeInTheDocument()
    expect(screen.getByTestId('window-win-2')).toBeInTheDocument()
  })

  it('shows placeholder content with correct app icon', () => {
    act(() => {
      useWindowStore.setState({
        windows: [
          {
            id: 'win-1', appId: 'finder', title: 'Finder',
            position: { x: 50, y: 50 }, size: { width: 800, height: 500 },
            zIndex: 100, isFocused: true, isMinimized: false, isMaximized: false,
          },
        ],
        activeWindowId: 'win-1',
      })
    })

    render(<WindowManager />)
    expect(screen.getByText('📁')).toBeInTheDocument()
  })
})
