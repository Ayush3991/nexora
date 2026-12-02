import { Component } from 'react'

/** Catches render/load errors (e.g. a missing GLB) and shows `fallback`. */
export default class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error) {
    this.props.onError?.(error)
    if (import.meta.env.DEV) console.warn('[NEXORA] Falling back after error:', error)
  }

  render() {
    return this.state.hasError ? this.props.fallback ?? null : this.props.children
  }
}
