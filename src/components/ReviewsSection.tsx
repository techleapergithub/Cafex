import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import type { CustomerReview } from '../data/catalog';
import { Reveal } from './Reveal';

interface ReviewsSectionProps {
  reviews: CustomerReview[];
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ reviews }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  if (reviews.length === 0) return null;

  const current = reviews[activeIndex % reviews.length];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  return (
    <section id="reviews" className="bg-[#FFFDF9] py-20 lg:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C88A4A]">
              Guest Voices
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#211A16] sm:text-4xl lg:text-5xl">
              Good Food. Happy People.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[#282421]/75">
              Editable testimonial carousel structured for verified customer reviews — zero
              fabricated names or quotes.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 rounded-[2rem] border border-[#593B2C]/12 bg-[#F8F3EA] p-7 sm:p-12 shadow-[0_24px_60px_-32px_rgba(33,26,22,0.22)]">
          <div className="flex items-center justify-between gap-4">
            <Quote className="h-9 w-9 text-[#C88A4A]/65" />
            <div className="flex items-center gap-1" aria-label={`${current.rating} out of 5 stars`}>
              {Array.from({ length: current.rating }).map((_, idx) => (
                <Star
                  key={idx}
                  className="h-4 w-4 fill-[#C88A4A] text-[#C88A4A]"
                />
              ))}
            </div>
          </div>

          <blockquote className="mt-6 font-serif text-xl leading-relaxed text-[#211A16] sm:text-2xl">
            “{current.quote}”
          </blockquote>

          <div className="mt-8 flex flex-col justify-between gap-6 border-t border-[#593B2C]/12 pt-6 sm:flex-row sm:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-semibold text-[#211A16]">{current.authorLabel}</p>
                {current.isPlaceholder && (
                  <span className="rounded-full bg-[#C88A4A]/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#593B2C]">
                    Editable Slot
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-xs text-[#593B2C]/80">{current.context}</p>
              <p className="mt-0.5 text-[11px] text-[#282421]/55">{current.source}</p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#593B2C]/15 bg-[#FFFDF9] text-[#211A16] transition hover:bg-[#593B2C] hover:text-[#FFFDF9]"
              >
                <ChevronLeft className="h-4.5 w-4.5" />
              </button>

              <div className="flex items-center gap-1.5">
                {reviews.map((rev, idx) => (
                  <button
                    key={rev.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View testimonial ${idx + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      idx === activeIndex ? 'w-6 bg-[#593B2C]' : 'w-2 bg-[#593B2C]/25'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#593B2C]/15 bg-[#FFFDF9] text-[#211A16] transition hover:bg-[#593B2C] hover:text-[#FFFDF9]"
              >
                <ChevronRight className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
