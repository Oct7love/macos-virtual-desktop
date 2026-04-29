import { describe, it, expect, beforeEach } from 'vitest'
import { registerApp, getApp, getAllApps, unregisterApp, clearRegistry } from './app-registry'
import type { AppRegistration } from '@shared/types'

const mockApp: AppRegistration = {
  appId: 'test-app',
  name: 'Test App',
  icon: '🧪',
  launchComponent: () => null,
  defaultWindowSize: { width: 800, height: 600 },
  capabilities: ['resizable', 'minimizable'],
}

describe('AppRegistry', () => {
  beforeEach(() => {
    clearRegistry()
  })

  it('should register an app', () => {
    registerApp(mockApp)
    expect(getApp('test-app')).toEqual(mockApp)
  })

  it('should return undefined for unregistered app', () => {
    expect(getApp('nonexistent')).toBeUndefined()
  })

  it('should return all registered apps', () => {
    registerApp(mockApp)
    registerApp({ ...mockApp, appId: 'test-app-2', name: 'Test App 2' })
    expect(getAllApps()).toHaveLength(2)
  })

  it('should unregister an app', () => {
    registerApp(mockApp)
    expect(unregisterApp('test-app')).toBe(true)
    expect(getApp('test-app')).toBeUndefined()
  })

  it('should not duplicate existing app', () => {
    registerApp(mockApp)
    registerApp(mockApp) // should warn and skip
    expect(getAllApps()).toHaveLength(1)
  })
})