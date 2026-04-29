/** Core type definitions for the macOS Virtual Desktop Simulator */

/** 2D position */
export interface Position {
  x: number
  y: number
}

/** 2D size */
export interface Size {
  width: number
  height: number
}

/** Window state */
export interface WindowState {
  id: string
  appId: string
  title: string
  position: Position
  size: Size
  zIndex: number
  isFocused: boolean
  isMinimized: boolean
  isMaximized: boolean
  minSize?: Size
}

/** App registration (used by AppRegistry) */
export interface AppRegistration {
  appId: string
  name: string
  icon: string
  launchComponent: React.ComponentType
  defaultWindowSize: Size
  capabilities: ('fullscreen' | 'resizable' | 'minimizable')[]
}

/** System services interface (provided to apps by the virtual OS) */
export interface SystemServices {
  fileSystem: unknown // Phase 2
  notification: unknown // Phase 4
  storage: unknown // Phase 2
  windowManager: unknown // Phase 2
}