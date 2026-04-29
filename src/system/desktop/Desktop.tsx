/**
 * Desktop - Virtual desktop background component
 * Renders wallpaper and desktop icons (Phase 1: wallpaper only)
 */
export function Desktop() {
  return (
    <div
      className="absolute inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900"
      style={{ zIndex: 0 }}
      data-testid="desktop"
    >
      {/* Wallpaper layer — placeholder gradient, will be replaced with real wallpaper in Phase 1 */}
      {/* Desktop icons will be added in Phase 1 */}
    </div>
  )
}