import { Component, Suspense, type ReactNode } from 'react'
import { useWebGL } from '../lib/hooks'

interface S { failed: boolean }
class Boundary extends Component<{ fallback: ReactNode; children: ReactNode; onError?: () => void }, S> {
  state: S = { failed: false }
  static getDerivedStateFromError(): S { return { failed: true } }
  componentDidCatch() { this.props.onError?.() }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}

/** Renders a WebGL scene only when supported; otherwise (or on error) renders the CSS fallback. */
export function Scene({ children, fallback = null, onError }: { children: ReactNode; fallback?: ReactNode; onError?: () => void }) {
  const ok = useWebGL()
  if (!ok) return <>{fallback}</>
  return (
    <Boundary fallback={fallback} onError={onError}>
      <Suspense fallback={fallback}>{children}</Suspense>
    </Boundary>
  )
}
