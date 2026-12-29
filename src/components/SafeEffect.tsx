import React from 'react';

type SafeEffectProps = { children: React.ReactNode; onError?: () => void };

/** Wraps decorative or 3D parts: if one fails, only that part goes away and the page stays readable. */
export default class SafeEffect extends React.Component<SafeEffectProps, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.warn('An effect could not run and was left out:', error);
    this.props.onError?.();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
