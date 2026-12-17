import React, { useEffect, useRef, useState } from 'react';
import { Box, CheckCircle2, Layers, RotateCw, ShoppingBag, Image as ImageIcon } from 'lucide-react';
import { SHOWCASE_MODELS, type ModelKey } from '../data/catalog';
import { LazyCanvasShell } from './three/LazyCanvasShell';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Reveal } from './Reveal';

interface FoodShowcase3DProps {
  selectedModelKey: ModelKey;
  onSelectModelKey: (key: ModelKey) => void;
  onAddLinkedProduct: (productId: string) => void;
}

export const FoodShowcase3D: React.FC<FoodShowcase3DProps> = ({
  selectedModelKey,
  onSelectModelKey,
  onAddLinkedProduct,
}) => {
  const reducedMotion = useReducedMotion();
  const [exploded, setExploded] = useState(false);
  const [forceStatic, setForceStatic] = useState(false);
  const [scrollDrivenExplode, setScrollDrivenExplode] = useState(true);
  const sectionRef = useRef<HTMLElement | null>(null);

  const activeSpec =
    SHOWCASE_MODELS.find((m) => m.key === selectedModelKey) ?? SHOWCASE_MODELS[0];

  // Auto-reset exploded state when switching away from layered models
  useEffect(() => {
    if (!activeSpec.supportsExplodedView) {
      setExploded(false);
    }
  }, [activeSpec.supportsExplodedView]);

  // Subtle scroll-linked exploded preview when sandwich/burger is in middle of viewport
  useEffect(() => {
    if (reducedMotion || !activeSpec.supportsExplodedView || !scrollDrivenExplode) return;

    const handleScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const centerRatio = (rect.top + rect.height * 0.5) / viewportH;
      // Gently separate layers as the showcase crosses the center reading band
      setExploded(centerRatio > 0.28 && centerRatio < 0.68);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeSpec.supportsExplodedView, reducedMotion, scrollDrivenExplode]);

  return (
    <section
      ref={sectionRef}
      id="showcase-3d"
      className="relative bg-[#211A16] py-20 text-[#F8F3EA] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[#F8F3EA]/12 pb-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#C88A4A]/40 bg-[#C88A4A]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#C88A4A]">
                <Box className="h-3.5 w-3.5" />
                Signature 3D Culinary Studio
              </span>
              <h2 className="font-serif text-3xl font-bold tracking-tight text-[#FFFDF9] sm:text-4xl lg:text-5xl">
                Inspect Every Layer Before You Order.
              </h2>
              <p className="text-sm leading-relaxed text-[#F8F3EA]/75 sm:text-base">
                Switch between five real-time 3D CAFEX creations. Only the visible dish loads on
                demand for smooth performance, with studio photography fallbacks anytime.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setForceStatic((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-full border border-[#F8F3EA]/20 bg-[#282421] px-4 py-2 text-xs font-semibold text-[#F8F3EA] transition hover:border-[#C88A4A]"
              >
                {forceStatic ? (
                  <>
                    <RotateCw className="h-3.5 w-3.5 text-[#C88A4A]" />
                    Switch to 3D Canvas
                  </>
                ) : (
                  <>
                    <ImageIcon className="h-3.5 w-3.5 text-[#C88A4A]" />
                    Static Photo Fallback
                  </>
                )}
              </button>
            </div>
          </div>
        </Reveal>

        {/* Dish Selector Pills */}
        <div
          className="mt-8 flex flex-wrap gap-2.5"
          role="tablist"
          aria-label="3D Food Showcase Models"
        >
          {SHOWCASE_MODELS.map((item) => {
            const active = item.key === activeSpec.key;
            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectModelKey(item.key)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  active
                    ? 'bg-[#C88A4A] text-[#211A16] shadow-md'
                    : 'border border-[#F8F3EA]/15 bg-[#282421]/70 text-[#F8F3EA]/80 hover:border-[#C88A4A]/50 hover:text-[#FFFDF9]'
                }`}
              >
                {item.title}
              </button>
            );
          })}
        </div>

        {/* Main Stage Grid */}
        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* 3D Interactive Canvas */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] border border-[#F8F3EA]/12 bg-gradient-to-b from-[#2E2520] to-[#1A1411] p-3 shadow-2xl">
              <div className="relative h-full w-full overflow-hidden rounded-[1.5rem] bg-[#261E1A]">
                <LazyCanvasShell
                  key={activeSpec.key}
                  modelKey={activeSpec.key}
                  modelUrl={activeSpec.modelUrl}
                  fallbackImage={activeSpec.fallbackImage}
                  alt={activeSpec.title}
                  reducedMotion={reducedMotion}
                  exploded={exploded}
                  forceStatic={forceStatic}
                />

                {/* Interactive Exploded-View Control for Sandwich & Burger */}
                {activeSpec.supportsExplodedView && !forceStatic && (
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setScrollDrivenExplode(false);
                        setExploded((prev) => !prev);
                      }}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold shadow-lg transition ${
                        exploded
                          ? 'bg-[#C88A4A] text-[#211A16]'
                          : 'bg-[#FFFDF9] text-[#211A16] hover:bg-[#F8F3EA]'
                      }`}
                    >
                      <Layers className="h-3.5 w-3.5" />
                      {exploded ? 'Reassemble Layers' : 'Explode Ingredients'}
                    </button>

                    <span className="rounded-full bg-[#211A16]/80 px-3 py-1.5 text-[11px] text-[#F8F3EA]/85 backdrop-blur-sm">
                      Drag to orbit · Scroll or toggle to explode
                    </span>
                  </div>
                )}

                {!activeSpec.supportsExplodedView && !forceStatic && (
                  <div className="pointer-events-none absolute bottom-4 right-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#211A16]/80 px-3.5 py-1.5 text-[11px] text-[#F8F3EA]/85 backdrop-blur-sm">
                      <RotateCw className="h-3 w-3 text-[#C88A4A]" />
                      Drag to inspect 360°
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Info & Action Card */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C88A4A]">
                {activeSpec.subtitle}
              </p>
              <h3 className="mt-2 font-serif text-3xl font-bold text-[#FFFDF9]">
                {activeSpec.title}
              </h3>
            </div>

            <ul className="space-y-3 border-y border-[#F8F3EA]/12 py-6">
              {activeSpec.highlights.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-[#F8F3EA]/85">
                  <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#C88A4A]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onAddLinkedProduct(activeSpec.linkedProductId)}
                className="inline-flex items-center gap-2 rounded-full bg-[#C88A4A] px-6 py-3 text-sm font-semibold text-[#211A16] transition hover:bg-[#dfb07e]"
              >
                <ShoppingBag className="h-4 w-4" />
                Add Signature Dish to Cart
              </button>

              {activeSpec.supportsExplodedView && !forceStatic && (
                <button
                  type="button"
                  onClick={() => {
                    setScrollDrivenExplode(false);
                    setExploded((prev) => !prev);
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-[#F8F3EA]/20 px-5 py-3 text-sm font-semibold text-[#FFFDF9] transition hover:border-[#C88A4A]"
                >
                  <Layers className="h-4 w-4 text-[#C88A4A]" />
                  {exploded ? 'Collapse View' : 'Exploded View'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
