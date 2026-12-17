import React, { Component, Suspense, useEffect, useState } from 'react';
import type { ModelKey } from '../../data/catalog';
import { useInView } from '../../hooks/useInView';

const ThreeModelScene = React.lazy(() => import('./ThreeModelScene'));

interface ErrorBoundaryState {
  hasError: boolean;
}

class SceneErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface LazyCanvasShellProps {
  modelKey: ModelKey;
  modelUrl: string;
  fallbackImage: string;
  alt: string;
  reducedMotion: boolean;
  exploded?: boolean;
  isHero?: boolean;
  scrollProgress?: number;
  eager?: boolean;
  forceStatic?: boolean;
}

export const LazyCanvasShell: React.FC<LazyCanvasShellProps> = ({
  modelKey,
  modelUrl,
  fallbackImage,
  alt,
  reducedMotion,
  exploded = false,
  isHero = false,
  scrollProgress = 0,
  eager = false,
  forceStatic = false,
}) => {
  const { ref, inView } = useInView<HTMLDivElement>({
    threshold: 0.08,
    rootMargin: '140px 0px',
    triggerOnce: false,
  });
  const [hasActivated, setHasActivated] = useState(eager);
  const [webglAvailable, setWebglAvailable] = useState(true);

  useEffect(() => {
    if (eager || inView) {
      setHasActivated(true);
    }
  }, [eager, inView]);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (!gl) setWebglAvailable(false);
    } catch {
      setWebglAvailable(false);
    }
  }, []);

  const staticFallback = (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl bg-[#F8F3EA]">
      <img
        src={fallbackImage}
        alt={alt}
        className="h-full w-full object-cover"
        loading={eager ? 'eager' : 'lazy'}
      />
    </div>
  );

  const shouldRender3D = webglAvailable && !forceStatic && hasActivated && (eager || inView);

  return (
    <div ref={ref} className="relative h-full w-full">
      {shouldRender3D ? (
        <SceneErrorBoundary fallback={staticFallback}>
          <Suspense fallback={staticFallback}>
            <ThreeModelScene
              modelKey={modelKey}
              modelUrl={modelUrl}
              reducedMotion={reducedMotion}
              exploded={exploded}
              isHero={isHero}
              scrollProgress={scrollProgress}
            />
          </Suspense>
        </SceneErrorBoundary>
      ) : (
        staticFallback
      )}
    </div>
  );
};
