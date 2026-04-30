import { create } from 'zustand'
import type { WindowState, Position, Size } from '@shared/types'

/**
 * Window Manager Store
 *
 * Manages all virtual desktop windows:
 *   - Create / remove windows
 *   - Focus / un-focus
 *   - Minimize / maximize / restore
 *   - Drag / resize
 *   - Z-index stacking
 */

let nextZIndex = 100

const DEFAULT_MIN_SIZE: Size = { width: 400, height: 300 }

interface WindowStore {
  windows: WindowState[]
  activeWindowId: string | null

  /** Create a new window. Returns the window ID. */
  createWindow: (opts: {
    appId: string
    title: string
    position?: Position
    size?: Size
    minSize?: Size
  }) => string

  /** Remove a window by ID. */
  removeWindow: (id: string) => void

  /** Focus a window (bring to front). */
  focusWindow: (id: string) => void

  /** Move a window to a new position. */
  moveWindow: (id: string, position: Position) => void

  /** Resize a window. Enforces min size. */
  resizeWindow: (id: string, size: Size) => void

  /** Minimize a window (hide from desktop). */
  minimizeWindow: (id: string) => void

  /** Toggle maximize / restore. */
  toggleMaximize: (id: string) => void

  /** Restore a minimized window. */
  restoreWindow: (id: string) => void

  /** Get windows for a specific app. */
  getWindowsByApp: (appId: string) => WindowState[]

  /** Check if an app has any running (non-closed) windows. */
  isAppRunning: (appId: string) => boolean
}

export const useWindowStore = create<WindowStore>((set, get) => ({
  windows: [],
  activeWindowId: null,

  createWindow: ({ appId, title, position, size, minSize }) => {
    const id = `win-${appId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    const zIndex = ++nextZIndex

    const windowSize = size ?? { width: 800, height: 520 }

    // Default position: centered horizontally, slightly above center vertically
    const defaultX = Math.max(40, (window.innerWidth - windowSize.width) / 2)
    const defaultY = Math.max(30, (window.innerHeight - windowSize.height) / 2 - 30)
    const windowPos = position ?? { x: defaultX, y: defaultY }

    const newWindow: WindowState = {
      id,
      appId,
      title,
      position: windowPos,
      size: windowSize,
      zIndex,
      isFocused: true,
      isMinimized: false,
      isMaximized: false,
      minSize: minSize ?? DEFAULT_MIN_SIZE,
    }

    set((state) => ({
      windows: [
        ...state.windows.map((w) => ({ ...w, isFocused: false })),
        newWindow,
      ],
      activeWindowId: id,
    }))

    return id
  },

  removeWindow: (id) => {
    set((state) => {
      const remaining = state.windows.filter((w) => w.id !== id)
      const newActive =
        state.activeWindowId === id
          ? remaining.filter((w) => !w.isMinimized).sort((a, b) => b.zIndex - a.zIndex)[0]?.id ?? null
          : state.activeWindowId
      return {
        windows: remaining,
        activeWindowId: newActive,
      }
    })
  },

  focusWindow: (id) => {
    const zIndex = ++nextZIndex
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id
          ? { ...w, isFocused: true, zIndex }
          : { ...w, isFocused: false }
      ),
      activeWindowId: id,
    }))
  },

  moveWindow: (id, position) => {
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id ? { ...w, position } : w
      ),
    }))
  },

  resizeWindow: (id, size) => {
    set((state) => ({
      windows: state.windows.map((w) => {
        if (w.id !== id) return w
        const minW = w.minSize?.width ?? DEFAULT_MIN_SIZE.width
        const minH = w.minSize?.height ?? DEFAULT_MIN_SIZE.height
        return {
          ...w,
          size: {
            width: Math.max(minW, size.width),
            height: Math.max(minH, size.height),
          },
        }
      }),
    }))
  },

  minimizeWindow: (id) => {
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id ? { ...w, isMinimized: true, isFocused: false } : w
      ),
      activeWindowId:
        state.activeWindowId === id
          ? state.windows
              .filter((w) => w.id !== id && !w.isMinimized)
              .sort((a, b) => b.zIndex - a.zIndex)[0]?.id ?? null
          : state.activeWindowId,
    }))
  },

  toggleMaximize: (id) => {
    set((state) => ({
      windows: state.windows.map((w) => {
        if (w.id !== id) return w
        if (w.isMaximized) {
          // Restore: use stored pre-maximize position/size (stored as data attributes — here we approximate)
          return {
            ...w,
            isMaximized: false,
            // Restore to a reasonable default; in real impl we'd store prev position/size
          }
        }
        // Maximize: fill viewport minus menubar
        return {
          ...w,
          isMaximized: true,
          position: { x: 0, y: 25 },
          size: { width: window.innerWidth, height: window.innerHeight - 25 },
        }
      }),
    }))
  },

  restoreWindow: (id) => {
    const zIndex = ++nextZIndex
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id ? { ...w, isMinimized: false, isFocused: true, zIndex } : { ...w, isFocused: false }
      ),
      activeWindowId: id,
    }))
  },

  getWindowsByApp: (appId) => {
    return get().windows.filter((w) => w.appId === appId)
  },

  isAppRunning: (appId) => {
    return get().windows.some((w) => w.appId === appId)
  },
}))