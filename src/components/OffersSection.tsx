import React from 'react';
import { CalendarClock, Check, ShoppingBag, Sparkles } from 'lucide-react';
import type { SpecialOffer } from '../data/catalog';
import { useCart } from '../context/CartContext';
import { Reveal } from './Reveal';

interface OffersSectionProps {
  offers: SpecialOffer[];
  currencySymbol: string;
}

export const OffersSection: React.FC<OffersSectionProps> = ({ offers, currencySymbol }) => {
  const { addItem, openCart } = useCart();

  const handleAddOffer = (offer: SpecialOffer) => {
    addItem({
      id: offer.id,
      name: offer.title,
      price: offer.price,
      image: offer.image,
      category: 'Combo Offer',
    });
    openCart();
  };

  return (
    <section id="offers" className="bg-[#FFFDF9] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C88A4A]">
              <Sparkles className="h-3.5 w-3.5" />
              Curated Pairings
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#211A16] sm:text-4xl lg:text-5xl">
              Made for Your Cravings.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#282421]/75 sm:text-base">
              Thoughtfully bundled café pairings with configurable combo titles, validity windows,
              and live store pricing.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {offers.map((offer, idx) => (
            <Reveal key={offer.id} delayMs={idx * 90}>
              <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-[#593B2C]/12 bg-[#F8F3EA] shadow-[0_20px_45px_-28px_rgba(33,26,22,0.28)] transition duration-300 hover:-translate-y-1">
                <div className="relative aspect-[16/10] overflow-hidden bg-[#EFE5D5]">
                  <img
                    src={offer.image}
                    alt={offer.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-[#211A16]/85 px-3.5 py-1 text-[11px] font-semibold text-[#FFFDF9] backdrop-blur-xs">
                    {offer.subtitle}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-[#211A16]">
                      {offer.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#282421]/80">
                      {offer.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-[#593B2C]/10 pt-4">
                      {offer.includedItems.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs font-medium text-[#593B2C]"
                        >
                          <Check className="h-3.5 w-3.5 text-[#C88A4A]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 space-y-4 border-t border-[#593B2C]/12 pt-5">
                    <div className="flex items-center gap-2 text-xs text-[#282421]/70">
                      <CalendarClock className="h-3.5 w-3.5 text-[#C88A4A]" />
                      <span>{offer.validity}</span>
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <span className="font-serif text-2xl font-bold text-[#211A16]">
                          {currencySymbol}
                          {offer.price}
                        </span>
                        {offer.isPlaceholderPrice && (
                          <span className="block text-[10px] text-[#282421]/55">
                            Editable combo price
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAddOffer(offer)}
                        className="inline-flex items-center gap-2 rounded-full bg-[#593B2C] px-5 py-2.5 text-xs font-semibold text-[#FFFDF9] transition hover:bg-[#211A16]"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" />
                        Order Combo
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
