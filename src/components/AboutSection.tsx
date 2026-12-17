import React from 'react';
import { Coffee, Leaf, Sparkles, UtensilsCrossed } from 'lucide-react';
import { Reveal } from './Reveal';

const PILLARS = [
  {
    icon: Coffee,
    title: 'Small-Batch Roasted Beans',
    text: 'Dialed in each morning for velvety crema, natural caramel sweetness, and zero bitterness.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Fresh Kitchen Craft',
    text: 'Every momo, toasted sourdough club, and brioche burger is cooked fresh when you order.',
  },
  {
    icon: Leaf,
    title: 'Honest Ingredients',
    text: 'Crisp farm produce, aged cheeses, and house-whisked sauces with zero shortcuts.',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="bg-[#FFFDF9] py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Left: Café Interior Photography with subtle reveal */}
        <div className="lg:col-span-6">
          <Reveal>
            <div className="relative">
              <div className="overflow-hidden rounded-[2rem] border border-[#593B2C]/12 shadow-[0_28px_60px_-28px_rgba(33,26,22,0.3)]">
                <img
                  src="/images/cafe-interior.jpg"
                  alt="CAFEX sunlit café interior with cream walls and warm wood seating"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition duration-700 hover:scale-[1.03]"
                />
              </div>

              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:right-6 rounded-2xl border border-[#593B2C]/12 bg-[#F8F3EA]/95 px-6 py-4 shadow-lg backdrop-blur-sm">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C88A4A]">
                  The CAFEX Philosophy
                </p>
                <p className="mt-1 font-serif text-lg font-bold text-[#211A16]">
                  Good Food. Great Coffee. Better Moments.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right: Brand Story & Positioning */}
        <div className="lg:col-span-6 space-y-6">
          <Reveal delayMs={100}>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C88A4A]">
              <Sparkles className="h-3.5 w-3.5" />
              Our Story & Space
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#211A16] sm:text-4xl lg:text-5xl">
              More Than Just a Café.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#282421]/85">
              CAFEX was created as a welcoming neighbourhood room where specialty coffee meets
              comforting, freshly cooked food. Whether you drop in for a quick morning flat white,
              a midday grilled sourdough sandwich, or evening steamed momos with friends, the pace
              stays unhurried and warm.
            </p>
          </Reveal>

          <Reveal delayMs={180}>
            <div className="space-y-4 pt-2">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="flex items-start gap-4 rounded-2xl border border-[#593B2C]/10 bg-[#F8F3EA]/65 p-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#593B2C] text-[#FFFDF9]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-serif text-base font-bold text-[#211A16]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#282421]/75">{pillar.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
