import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, act } from '@testing-library/react'
import { Desktop } from './desktop/Desktop'
import { MenuBar } from './menu-bar/MenuBar'
import { Dock } from './dock/Dock'
import { useWindowStore } from '@system/window-manager/useWindowStore'
import App from '../App'

describe('Shell Layout', () => {
  describe('App (full shell)', () => {
    it('should render shell container', () => {
      render(<App />)
      expect(screen.getByTestId('shell-container')).toBeInTheDocument()
    })

    it('should render all three layers', () => {
      render(<App />)
      expect(screen.getByTestId('desktop')).toBeInTheDocument()
      expect(screen.getByTestId('menu-bar')).toBeInTheDocument()
      expect(screen.getByTestId('dock')).toBeInTheDocument()
    })
  })

  describe('Desktop', () => {
    it('should render desktop background', () => {
      render(<Desktop />)
      expect(screen.getByTestId('desktop')).toBeInTheDocument()
    })

    it('should render desktop icons', () => {
      render(<Desktop />)
      expect(screen.getByTestId('desktop-icon-hd')).toBeInTheDocument()
      expect(screen.getByTestId('desktop-icon-documents')).toBeInTheDocument()
      expect(screen.getByTestId('desktop-icon-downloads')).toBeInTheDocument()
    })

    it('should show phase indicator', () => {
      render(<Desktop />)
      expect(screen.getByText('macOS-like Virtual Desktop')).toBeInTheDocument()
      expect(screen.getByText(/Phase 1/)).toBeInTheDocument()
    })
  })

  describe('MenuBar', () => {
    it('should render menu bar', () => {
      render(<MenuBar />)
      expect(screen.getByTestId('menu-bar')).toBeInTheDocument()
    })

    it('should render system logo', () => {
      render(<MenuBar />)
      expect(screen.getByTestId('system-logo')).toBeInTheDocument()
    })

    it('should show app name', () => {
      render(<MenuBar />)
      expect(screen.getByText('Virtual Desktop')).toBeInTheDocument()
    })

    it('should render menu items', () => {
      render(<MenuBar />)
      expect(screen.getByText('File')).toBeInTheDocument()
      expect(screen.getByText('Edit')).toBeInTheDocument()
      expect(screen.getByText('Help')).toBeInTheDocument()
    })

    it('should render status icons', () => {
      render(<MenuBar />)
      expect(screen.getByTestId('icon-wifi')).toBeInTheDocument()
      expect(screen.getByTestId('icon-battery')).toBeInTheDocument()
      expect(screen.getByTestId('icon-search')).toBeInTheDocument()
    })
  })

  describe('Dock', () => {
    beforeEach(() => {
      useWindowStore.setState({ windows: [], activeWindowId: null })
    })

    it('should render dock', () => {
      render(<Dock />)
      expect(screen.getByTestId('dock')).toBeInTheDocument()
    })

    it('should render all dock items', () => {
      render(<Dock />)
      expect(screen.getByTestId('dock-item-finder')).toBeInTheDocument()
      expect(screen.getByTestId('dock-item-terminal')).toBeInTheDocument()
      expect(screen.getByTestId('dock-item-notes')).toBeInTheDocument()
      expect(screen.getByTestId('dock-item-calculator')).toBeInTheDocument()
      expect(screen.getByTestId('dock-item-minecraft')).toBeInTheDocument()
      expect(screen.getByTestId('dock-item-trash')).toBeInTheDocument()
    })

    it('should render separator', () => {
      render(<Dock />)
      expect(screen.getByTestId('dock-separator')).toBeInTheDocument()
    })

    it('should show running indicator when app has open window', () => {
      // Create a Finder window in the store
      act(() => {
        useWindowStore.getState().createWindow({ appId: 'finder', title: 'Finder' })
      })

      render(<Dock />)
      expect(screen.getByTestId('dock-running-finder')).toBeInTheDocument()
    })

    it('should not show running indicator when no windows open', () => {
      render(<Dock />)
      expect(screen.queryByTestId('dock-running-finder')).not.toBeInTheDocument()
    })
  })
})