import { useCallback, useEffect, useRef } from 'react'
import type { Position } from '@shared/types'

/**
 * useWindowDrag — Hook for dragging a window by its titlebar.
 *
 * Returns `onDragStart` to attach to onMouseDown on the titlebar.
 * Calls `onMove` with the new position during drag.
 *
 * Constraints (frontend_guideline.md §4.5):
 *   - Titlebar must remain at least 25px from top (menubar)
 */
export function useWindowDrag(
  windowId: string,
  currentPosition: Position,
  onMove: (id: string, position: Position) => void,
) {
  const dragStartRef = useRef<{ mouseX: number; mouseY: number; winX: number; winY: number } | null>(null)
  const onMoveRef = useRef(onMove)

  useEffect(() => {
    onMoveRef.current = onMove
  }, [onMove])

  const cleanup = useCallback(() => {
    dragStartRef.current = null
    document.body.style.cursor = ''
    document.body.style.userSelect = ''
  }, [])

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!dragStartRef.current) return
      const { mouseX, mouseY, winX, winY } = dragStartRef.current
      const dx = e.clientX - mouseX
      const dy = e.clientY - mouseY

      // Constraint: titlebar visible ≥ 25px from top (menubar height)
      const newY = Math.max(25, winY + dy)

      onMoveRef.current(windowId, {
        x: winX + dx,
        y: newY,
      })
    },
    [windowId],
  )

  const handleMouseUp = useCallback(() => {
    document.removeEventListener('mousemove', handleMouseMove)
    cleanup()
  }, [handleMouseMove, cleanup])

  const onDragStart = useCallback(
    (e: React.MouseEvent) => {
      if (e.button !== 0) return

      dragStartRef.current = {
        mouseX: e.clientX,
        mouseY: e.clientY,
        winX: currentPosition.x,
        winY: currentPosition.y,
      }

      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp, { once: true })
      document.body.style.cursor = 'default'
      document.body.style.userSelect = 'none'
    },
    [currentPosition, handleMouseMove, handleMouseUp],
  )

  return { onDragStart }
}
