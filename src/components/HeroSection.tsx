import React, { useEffect, useState } from 'react';
import { ArrowRight, Coffee, Eye, RotateCw, Sparkles } from 'lucide-react';
import { LazyCanvasShell } from './three/LazyCanvasShell';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface HeroSectionProps {
  onExploreMenu: () => void;
  onOrderNow: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreMenu, onOrderNow }) => {
  const reducedMotion = useReducedMotion();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [forceStatic, setForceStatic] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const progress = Math.min(1, Math.max(0, window.scrollY / 640));
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#F8F3EA] pt-28 pb-16 sm:pt-32 sm:pb-24 lg:min-h-[92vh] lg:flex lg:items-center"
    >
      {/* Subtle architectural cream & caramel radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[520px] w-[520px] rounded-full bg-[#C88A4A]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-[400px] w-[400px] rounded-full bg-[#593B2C]/8 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left: Editorial Copy & Prominent CTAs */}
        <div
          className="lg:col-span-6 space-y-7 transition-transform duration-300"
          style={
            reducedMotion
              ? undefined
              : {
                  transform: `translateY(${scrollProgress * -18}px)`,
                }
          }
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#593B2C]/15 bg-[#FFFDF9] px-4 py-1.5 shadow-xs">
            <Coffee className="h-4 w-4 text-[#C88A4A]" />
            <span className="text-xs font-medium tracking-[0.14em] uppercase text-[#593B2C]">
              Good Food. Great Coffee. Better Moments.
            </span>
          </div>

          <h1 className="font-serif text-4xl font-bold leading-[1.08] tracking-tight text-[#211A16] sm:text-5xl lg:text-[3.75rem]">
            Your Daily Dose of{' '}
            <span className="italic font-semibold text-[#593B2C]">Delicious.</span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-[#282421]/85 sm:text-lg">
            Freshly brewed coffee, delicious bites, and unforgettable café moments. Crafted with
            single-origin beans, warm toasted sourdough, and handmade kitchen favourites.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="button"
              onClick={onExploreMenu}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#593B2C] px-7 py-3.5 text-sm font-semibold text-[#FFFDF9] shadow-[0_14px_30px_-12px_rgba(89,59,44,0.65)] transition hover:bg-[#211A16] focus:outline-none focus:ring-2 focus:ring-[#C88A4A]"
            >
              Explore Our Menu
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={onOrderNow}
              className="inline-flex items-center justify-center rounded-full border border-[#593B2C]/25 bg-[#FFFDF9] px-7 py-3.5 text-sm font-semibold text-[#211A16] shadow-xs transition hover:border-[#C88A4A] hover:bg-[#FFFDF9] hover:text-[#593B2C] focus:outline-none focus:ring-2 focus:ring-[#C88A4A]"
            >
              Order Now
            </button>
          </div>

          <div className="grid max-w-md grid-cols-3 gap-6 border-t border-[#593B2C]/12 pt-6">
            <div>
              <p className="font-serif text-2xl font-bold text-[#211A16]">100%</p>
              <p className="mt-0.5 text-xs text-[#282421]/75">Arabica Espresso</p>
            </div>
            <div>
              <p className="font-serif text-2xl font-bold text-[#211A16]">Fresh</p>
              <p className="mt-0.5 text-xs text-[#282421]/75">Made to Order Bites</p>
            </div>
            <div>
              <p className="font-serif text-2xl font-bold text-[#211A16]">3D</p>
              <p className="mt-0.5 text-xs text-[#282421]/75">Interactive Menu</p>
            </div>
          </div>
        </div>

        {/* Right: Realistic 3D Coffee Cup Composition */}
        <div className="relative lg:col-span-6">
          <div
            className="relative mx-auto aspect-square w-full max-w-[540px] rounded-[2.25rem] border border-[#593B2C]/12 bg-gradient-to-b from-[#FFFDF9] to-[#EFE5D5] p-3 shadow-[0_30px_70px_-28px_rgba(33,26,22,0.28)]"
            style={
              reducedMotion
                ? undefined
                : {
                    transform: `translateY(${scrollProgress * 16}px)`,
                  }
            }
          >
            <div className="relative h-full w-full overflow-hidden rounded-[1.75rem] bg-[#F5EDE0]/70">
              <LazyCanvasShell
                modelKey="coffee"
                modelUrl="/models/coffee-cup.glb"
                fallbackImage="/images/coffee-latte.jpg"
                alt="CAFEX signature ceramic latte cup with rosetta art"
                reducedMotion={reducedMotion}
                isHero
                scrollProgress={scrollProgress}
                eager
                forceStatic={forceStatic}
              />

              {/* Top Controls */}
              <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#211A16]/85 px-3 py-1.5 text-[11px] font-medium text-[#FFFDF9] backdrop-blur-sm">
                  <Sparkles className="h-3.5 w-3.5 text-[#C88A4A]" />
                  Interactive 3D Brew
                </span>
                <button
                  type="button"
                  onClick={() => setForceStatic((prev) => !prev)}
                  className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-[#593B2C]/15 bg-[#FFFDF9]/90 px-3 py-1.5 text-[11px] font-medium text-[#211A16] shadow-xs backdrop-blur-sm transition hover:bg-[#FFFDF9]"
                >
                  {forceStatic ? (
                    <>
                      <RotateCw className="h-3.5 w-3.5 text-[#C88A4A]" />
                      View 3D Model
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5 text-[#593B2C]" />
                      Studio Photo
                    </>
                  )}
                </button>
              </div>

              {/* Bottom Floating Micro-card */}
              <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                <div className="rounded-2xl border border-[#593B2C]/10 bg-[#FFFDF9]/92 px-4 py-2.5 shadow-sm backdrop-blur-sm">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C88A4A]">
                    House Signature
                  </p>
                  <p className="font-serif text-sm font-semibold text-[#211A16]">
                    Velvet Rosetta Latte
                  </p>
                </div>

                {!forceStatic && (
                  <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#FFFDF9]/90 px-3 py-1.5 text-[11px] font-medium text-[#593B2C] shadow-xs backdrop-blur-sm">
                    <RotateCw className="h-3 w-3" />
                    Drag to rotate
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
