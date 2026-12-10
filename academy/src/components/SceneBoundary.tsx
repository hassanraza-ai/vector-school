import { Component, useEffect, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  fallback: ReactNode;
}

export default class SceneBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export function UnavailableScene({ unavailable }: { unavailable: () => void }) {
  useEffect(unavailable, [unavailable]);
  return null;
}
