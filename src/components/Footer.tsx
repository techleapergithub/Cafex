import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#211A16] py-14 text-[#F8F3EA]">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
        <div>
          <span className="font-serif text-2xl font-bold tracking-[0.08em] text-[#FFFDF9]">
            CAFEX
          </span>
          <p className="mt-1.5 text-sm text-[#C88A4A]">
            Good Food. Great Coffee. Better Moments.
          </p>
        </div>

        <nav className="flex flex-wrap gap-6 text-sm text-[#F8F3EA]/80" aria-label="Footer">
          <a href="#home" className="hover:text-[#C88A4A]">Home</a>
          <a href="#about" className="hover:text-[#C88A4A]">About</a>
          <a href="#menu" className="hover:text-[#C88A4A]">Menu</a>
          <a href="#offers" className="hover:text-[#C88A4A]">Offers</a>
          <a href="#gallery" className="hover:text-[#C88A4A]">Gallery</a>
          <a href="#contact" className="hover:text-[#C88A4A]">Contact</a>
        </nav>

        <p className="text-xs text-[#F8F3EA]/55">
          © {new Date().getFullYear()} CAFEX. Crafted for freshly brewed coffee & culinary moments.
        </p>
      </div>
    </footer>
  );
};
