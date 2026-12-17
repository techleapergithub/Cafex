import React, { useMemo, useState } from 'react';
import {
  Box,
  Clock,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import {
  BRAND_CONFIG,
  MENU_CATEGORIES,
  type MenuProduct,
  type ModelKey,
  type ProductCategory,
} from '../data/catalog';
import { useCart } from '../context/CartContext';
import { Reveal } from './Reveal';

interface MenuSectionProps {
  products: MenuProduct[];
  currencySymbol: string;
  onInspect3D: (modelKey: ModelKey) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  products,
  currencySymbol,
  onInspect3D,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProductCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<MenuProduct | null>(null);
  const [modalQty, setModalQty] = useState(1);
  const [modalNote, setModalNote] = useState('');

  const { items, addItem, updateQuantity } = useCart();

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const catMatch = selectedCategory === 'All' || p.category === selectedCategory;
      const queryMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catMatch && queryMatch;
    });
  }, [products, selectedCategory, searchQuery]);

  const getCartQty = (id: string) => items.find((i) => i.id === id)?.quantity ?? 0;

  const openDetails = (product: MenuProduct) => {
    setActiveProduct(product);
    setModalQty(1);
    setModalNote('');
  };

  const handleModalAdd = () => {
    if (!activeProduct || activeProduct.availability === 'Sold Out') return;
    addItem(
      {
        id: activeProduct.id,
        name: activeProduct.name,
        price: activeProduct.price,
        image: activeProduct.image,
        category: activeProduct.category,
        note: modalNote.trim() || undefined,
      },
      modalQty
    );
    setActiveProduct(null);
  };

  return (
    <section id="menu" className="bg-[#F8F3EA] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C88A4A]">
                <Sparkles className="h-3.5 w-3.5" />
                Curated Café Kitchen
              </span>
              <h2 className="font-serif text-3xl font-bold tracking-tight text-[#211A16] sm:text-4xl lg:text-5xl">
                Our Delicious Favourites
              </h2>
              <p className="text-sm leading-relaxed text-[#282421]/80 sm:text-base">
                Prepared fresh to order across six café categories. Filter by craving, inspect
                ingredients, and customize your order.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#593B2C]/70" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search momos, latte, burger..."
                aria-label="Search menu products"
                className="w-full rounded-full border border-[#593B2C]/15 bg-[#FFFDF9] py-3 pl-11 pr-4 text-sm text-[#211A16] placeholder:text-[#282421]/45 shadow-xs focus:border-[#C88A4A] focus:outline-none focus:ring-2 focus:ring-[#C88A4A]/25"
              />
            </div>
          </div>
        </Reveal>

        {/* Category Filter Bar */}
        <div
          className="mt-8 flex flex-wrap items-center gap-2.5"
          role="tablist"
          aria-label="Menu Categories"
        >
          {MENU_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                  active
                    ? 'bg-[#593B2C] text-[#FFFDF9] shadow-sm'
                    : 'border border-[#593B2C]/15 bg-[#FFFDF9] text-[#282421] hover:border-[#C88A4A] hover:text-[#593B2C]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Configurable Pricing Transparency Banner */}
        <p className="mt-4 text-xs text-[#593B2C]/75">
          {BRAND_CONFIG.pricingNotice}
        </p>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-[#593B2C]/12 bg-[#FFFDF9] p-12 text-center">
            <p className="font-serif text-2xl font-semibold text-[#211A16]">
              No matching menu items found
            </p>
            <p className="mt-2 text-sm text-[#282421]/70">
              Try clearing your search term or switching back to All categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-5 rounded-full bg-[#593B2C] px-6 py-2.5 text-sm font-semibold text-[#FFFDF9]"
            >
              Show Full Menu
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const qty = getCartQty(product.id);
              const isSoldOut = product.availability === 'Sold Out';

              return (
                <article
                  key={product.id}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#593B2C]/10 bg-[#FFFDF9] shadow-[0_18px_40px_-28px_rgba(33,26,22,0.28)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(33,26,22,0.32)]"
                >
                  {/* Image Header */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#EFE5D5]">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      onClick={() => openDetails(product)}
                      className="h-full w-full cursor-pointer object-cover transition duration-500 group-hover:scale-105"
                    />

                    <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-2">
                      <span className="rounded-full bg-[#FFFDF9]/92 px-3 py-1 text-[11px] font-semibold text-[#593B2C] backdrop-blur-xs">
                        {product.category}
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold backdrop-blur-xs ${
                          product.availability === 'Available'
                            ? 'bg-emerald-900/85 text-[#FFFDF9]'
                            : product.availability === 'Limited Batch'
                            ? 'bg-[#C88A4A] text-[#211A16]'
                            : 'bg-[#211A16]/85 text-[#F8F3EA]'
                        }`}
                      >
                        {product.availability}
                      </span>
                    </div>

                    {product.modelKey && (
                      <button
                        type="button"
                        onClick={() => onInspect3D(product.modelKey!)}
                        title="View in 3D Studio"
                        className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#211A16]/80 px-3 py-1.5 text-[11px] font-semibold text-[#FFFDF9] backdrop-blur-xs transition hover:bg-[#593B2C]"
                      >
                        <Box className="h-3 w-3 text-[#C88A4A]" />
                        3D View
                      </button>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h3
                          onClick={() => openDetails(product)}
                          className="cursor-pointer font-serif text-xl font-bold text-[#211A16] transition group-hover:text-[#593B2C]"
                        >
                          {product.name}
                        </h3>
                        <div className="text-right shrink-0">
                          <span className="font-serif text-xl font-bold text-[#593B2C]">
                            {currencySymbol}
                            {product.price}
                          </span>
                          {product.isPlaceholderPrice && (
                            <span className="block text-[10px] text-[#282421]/50">
                              Editable rate
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#282421]/75">
                        {product.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#593B2C]/10 pt-4">
                      <button
                        type="button"
                        onClick={() => openDetails(product)}
                        className="text-xs font-semibold text-[#593B2C] underline-offset-4 hover:underline"
                      >
                        Product Details
                      </button>

                      {isSoldOut ? (
                        <button
                          type="button"
                          disabled
                          className="cursor-not-allowed rounded-full bg-[#282421]/10 px-5 py-2.5 text-xs font-semibold text-[#282421]/50"
                        >
                          Currently Sold Out
                        </button>
                      ) : qty > 0 ? (
                        <div className="inline-flex items-center gap-2 rounded-full bg-[#593B2C] px-2 py-1 text-[#FFFDF9]">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${product.name}`}
                            onClick={() => updateQuantity(product.id, qty - 1)}
                            className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-[#211A16]"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-5 text-center text-xs font-semibold">{qty}</span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${product.name}`}
                            onClick={() => updateQuantity(product.id, qty + 1)}
                            className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-[#211A16]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            addItem({
                              id: product.id,
                              name: product.name,
                              price: product.price,
                              image: product.image,
                              category: product.category,
                            })
                          }
                          className="inline-flex items-center gap-2 rounded-full bg-[#593B2C] px-5 py-2.5 text-xs font-semibold text-[#FFFDF9] transition hover:bg-[#211A16]"
                        >
                          <ShoppingBag className="h-3.5 w-3.5" />
                          Add to Cart
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Product Details Modal */}
      {activeProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#211A16]/55 p-4 backdrop-blur-xs"
          onClick={() => setActiveProduct(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-[#FFFDF9] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProduct(null)}
              aria-label="Close product details"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#FFFDF9]/90 text-[#211A16] shadow-sm hover:bg-[#F8F3EA]"
            >
              <X className="h-4.5 w-4.5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="aspect-square bg-[#EFE5D5]">
                <img
                  src={activeProduct.image}
                  alt={activeProduct.name}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C88A4A]">
                    <span>{activeProduct.category}</span>
                    <span>·</span>
                    <span>{activeProduct.dietary}</span>
                  </div>
                  <h3
                    id="product-modal-title"
                    className="mt-2 font-serif text-2xl font-bold text-[#211A16]"
                  >
                    {activeProduct.name}
                  </h3>
                  <p className="mt-2 font-serif text-2xl font-bold text-[#593B2C]">
                    {currencySymbol}
                    {activeProduct.price}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#282421]/80">
                    {activeProduct.description}
                  </p>

                  <div className="mt-4 flex items-center gap-4 text-xs text-[#593B2C]">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#C88A4A]" />
                      Prep: {activeProduct.prepTime}
                    </span>
                    <span>Status: {activeProduct.availability}</span>
                  </div>

                  <div className="mt-5">
                    <label className="block text-xs font-semibold text-[#211A16]">
                      Preparation Note (Optional)
                    </label>
                    <input
                      type="text"
                      value={modalNote}
                      onChange={(e) => setModalNote(e.target.value)}
                      placeholder="e.g. Less ice, extra spicy dip, oat milk..."
                      className="mt-1.5 w-full rounded-xl border border-[#593B2C]/15 bg-[#F8F3EA]/60 px-3.5 py-2.5 text-xs text-[#211A16] focus:border-[#C88A4A] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-3 pt-4 border-t border-[#593B2C]/10">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#593B2C]/20 px-2.5 py-1.5">
                    <button
                      type="button"
                      onClick={() => setModalQty((q) => Math.max(1, q - 1))}
                      className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-[#F8F3EA]"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-5 text-center text-sm font-semibold">{modalQty}</span>
                    <button
                      type="button"
                      onClick={() => setModalQty((q) => Math.min(25, q + 1))}
                      className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-[#F8F3EA]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={activeProduct.availability === 'Sold Out'}
                    onClick={handleModalAdd}
                    className="flex-1 rounded-full bg-[#593B2C] py-3 text-xs font-semibold text-[#FFFDF9] transition hover:bg-[#211A16] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {activeProduct.availability === 'Sold Out'
                      ? 'Sold Out'
                      : `Add · ${currencySymbol}${activeProduct.price * modalQty}`}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
