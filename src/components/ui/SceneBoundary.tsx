'use client';

import { Component, type ReactNode } from 'react';

/** Swallows WebGL/three errors so the page still renders without the scene. */
export class SceneBoundary extends Component<
    { children: ReactNode },
    { failed: boolean }
> {
    state = { failed: false };

    static getDerivedStateFromError() {
        return { failed: true };
    }

    render() {
        return this.state.failed ? null : this.props.children;
    }
}
