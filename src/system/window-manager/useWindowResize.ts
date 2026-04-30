import { useCallback, useEffect, useRef } from 'react'
import type { Position, Size, WindowState } from '@shared/types'

type ResizeDirection = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw'

/**
 * useWindowResize — Hook for resizing a window by its edges / corners.
 *
 * Returns `onResizeStart(direction)` to attach to onMouseDown on resize handles.
 * Respects minSize constraints.
 */
export function useWindowResize(
  windowState: WindowState,
  onResize: (id: string, size: Size) => void,
  onMove: (id: string, position: Position) => void,
) {
  const resizeStartRef = useRef<{
    mouseX: number
    mouseY: number
    winX: number
    winY: number
    winW: number
    winH: number
    direction: ResizeDirection
  } | null>(null)

  const onResizeRef = useRef(onResize)
  const onMoveRef = useRef(onMove)

  useEffect(() => {
    onResizeRef.current = onResize
  }, [onResize])

  useEffect(() => {
    onMoveRef.current = onMove
  }, [onMove])

  const minW = windowState.minSize?.width ?? 400
  const minH = windowState.minSize?.height ?? 300
  const windowId = windowState.id

  const cleanup = useCallback(() => {
    resizeStartRef.current = null
    document.body.style.cursor = ''
    document.body.style.userSelect = ''
  }, [])

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!resizeStartRef.current) return
      const { mouseX, mouseY, winX, winY, winW, winH, direction } = resizeStartRef.current
      const dx = e.clientX - mouseX
      const dy = e.clientY - mouseY

      let newX = winX
      let newY = winY
      let newW = winW
      let newH = winH

      if (direction.includes('e')) {
        newW = Math.max(minW, winW + dx)
      }
      if (direction.includes('w')) {
        const candidateW = Math.max(minW, winW - dx)
        newX = winX + (winW - candidateW)
        newW = candidateW
      }
      if (direction.includes('s')) {
        newH = Math.max(minH, winH + dy)
      }
      if (direction.includes('n')) {
        const candidateH = Math.max(minH, winH - dy)
        newY = Math.max(25, winY + (winH - candidateH))
        newH = winH - (newY - winY)
      }

      onResizeRef.current(windowId, { width: newW, height: newH })
      if (newX !== winX || newY !== winY) {
        onMoveRef.current(windowId, { x: newX, y: newY })
      }
    },
    [windowId, minW, minH],
  )

  const handleMouseUp = useCallback(() => {
    document.removeEventListener('mousemove', handleMouseMove)
    cleanup()
  }, [handleMouseMove, cleanup])

  const onResizeStart = useCallback(
    (direction: ResizeDirection) => (e: React.MouseEvent) => {
      if (e.button !== 0) return
      e.stopPropagation()

      resizeStartRef.current = {
        mouseX: e.clientX,
        mouseY: e.clientY,
        winX: windowState.position.x,
        winY: windowState.position.y,
        winW: windowState.size.width,
        winH: windowState.size.height,
        direction,
      }

      const cursorMap: Record<ResizeDirection, string> = {
        n: 'ns-resize', s: 'ns-resize', e: 'ew-resize', w: 'ew-resize',
        ne: 'nesw-resize', nw: 'nwse-resize', se: 'nwse-resize', sw: 'nesw-resize',
      }
      document.body.style.cursor = cursorMap[direction]
      document.body.style.userSelect = 'none'

      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp, { once: true })
    },
    [windowState.position, windowState.size, handleMouseMove, handleMouseUp],
  )

  return { onResizeStart }
}
