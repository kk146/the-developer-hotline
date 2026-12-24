import { Component, type ErrorInfo, type ReactNode } from 'react';

let cached: boolean | null = null;

/** True when the browser can create a WebGL context. */
export function supportsWebGL(): boolean {
  if (cached !== null) return cached;
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    cached = Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    cached = false;
  }
  return cached;
}

interface Props {
  children: ReactNode;
  onFail: (error: Error) => void;
}

interface State {
  failed: boolean;
}

/** Catches render-time 3D failures so visitors fall back to the accessible 2D experience. */
export class WebGLBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[3D world] falling back to 2D view:', error, info.componentStack);
    this.props.onFail(error);
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
