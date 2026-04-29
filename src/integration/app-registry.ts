/**
 * AppRegistry - Central registry for all virtual desktop applications
 * Apps register here to be launchable from Dock, Launchpad, or Finder.
 */
import type { AppRegistration } from '@shared/types'

const registry = new Map<string, AppRegistration>()

/**
 * Register an app in the virtual desktop system.
 */
export function registerApp(app: AppRegistration): void {
  if (registry.has(app.appId)) {
    console.warn(`[AppRegistry] App "${app.appId}" is already registered. Skipping.`)
    return
  }
  registry.set(app.appId, app)
  console.log(`[AppRegistry] Registered app: ${app.name} (${app.appId})`)
}

/**
 * Get a registered app by ID.
 */
export function getApp(appId: string): AppRegistration | undefined {
  return registry.get(appId)
}

/**
 * Get all registered apps.
 */
export function getAllApps(): AppRegistration[] {
  return Array.from(registry.values())
}

/**
 * Unregister an app.
 */
export function unregisterApp(appId: string): boolean {
  return registry.delete(appId)
}

/**
 * Clear the entire registry (for testing).
 */
export function clearRegistry(): void {
  registry.clear()
}