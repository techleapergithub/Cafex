import React, { useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface CartDrawerProps {
  currencySymbol: string;
}

interface OrderReceipt {
  orderCode: string;
  status: string;
  total: number;
  subtotal: number;
  taxes: number;
  orderType: string;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ currencySymbol }) => {
  const {
    items,
    subtotal,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [orderType, setOrderType] = useState<'dine-in' | 'pickup' | 'delivery'>('pickup');
  const [tableOrAddress, setTableOrAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  const estimatedTax = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + estimatedTax;

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!customerName.trim()) {
      setErrorMsg('Please enter your name.');
      return;
    }
    if (phone.trim().length < 7) {
      setErrorMsg('Please enter a valid contact phone number.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          phone,
          orderType,
          tableOrAddress,
          notes,
          items: items.map((i) => ({ id: i.id, quantity: i.quantity, note: i.note })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not place order.');
      } else {
        setReceipt(data);
        clearCart();
        setCheckoutOpen(false);
      }
    } catch {
      setErrorMsg('Unable to reach CAFEX order server. Ensure the backend API is running.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-[#211A16]/50 backdrop-blur-xs"
        onClick={closeCart}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Your CAFEX Order Cart"
        className="relative flex h-full w-full max-w-md flex-col bg-[#F8F3EA] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#593B2C]/12 bg-[#FFFDF9] px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#593B2C]" />
            <h2 className="font-serif text-xl font-bold text-[#211A16]">Your Café Order</h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F8F3EA] text-[#211A16] hover:bg-[#593B2C] hover:text-[#FFFDF9]"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {receipt ? (
            <div className="rounded-3xl border border-emerald-800/20 bg-[#FFFDF9] p-6 text-center shadow-sm">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-700" />
              <h3 className="mt-3 font-serif text-2xl font-bold text-[#211A16]">
                Order Confirmed
              </h3>
              <p className="mt-1 text-xs uppercase tracking-widest text-[#C88A4A] font-semibold">
                {receipt.orderCode}
              </p>
              <p className="mt-3 text-sm text-[#282421]/80">
                Status: <strong className="text-[#211A16]">{receipt.status}</strong> ({receipt.orderType})
              </p>
              <div className="mt-5 rounded-2xl bg-[#F8F3EA] p-4 text-sm space-y-1">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{currencySymbol}{receipt.subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Taxes (5%)</span>
                  <span>{currencySymbol}{receipt.taxes}</span>
                </div>
                <div className="flex justify-between border-t border-[#593B2C]/15 pt-2 font-bold text-[#211A16]">
                  <span>Total Payable</span>
                  <span>{currencySymbol}{receipt.total}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setReceipt(null);
                  closeCart();
                }}
                className="mt-6 w-full rounded-full bg-[#593B2C] py-3 text-sm font-semibold text-[#FFFDF9]"
              >
                Continue Exploring CAFEX
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-16">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FFFDF9] text-[#C88A4A] shadow-xs">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <h3 className="mt-4 font-serif text-xl font-bold text-[#211A16]">
                Your cart is empty
              </h3>
              <p className="mt-2 max-w-xs text-sm text-[#282421]/70">
                Add freshly brewed coffee, steamed momos, grilled sandwiches, or combos to start your order.
              </p>
              <button
                type="button"
                onClick={() => {
                  closeCart();
                  document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="mt-6 rounded-full bg-[#593B2C] px-6 py-3 text-sm font-semibold text-[#FFFDF9]"
              >
                Browse Menu
              </button>
            </div>
          ) : checkoutOpen ? (
            <form id="cafex-checkout-form" onSubmit={handleSubmitOrder} className="space-y-4">
              <button
                type="button"
                onClick={() => setCheckoutOpen(false)}
                className="text-xs font-semibold text-[#593B2C] hover:underline"
              >
                ← Back to Cart Items
              </button>

              <div>
                <label className="block text-xs font-semibold text-[#211A16]">Order Mode</label>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {(['pickup', 'dine-in', 'delivery'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setOrderType(mode)}
                      className={`rounded-xl py-2 text-xs font-semibold capitalize transition ${
                        orderType === mode
                          ? 'bg-[#593B2C] text-[#FFFDF9]'
                          : 'border border-[#593B2C]/15 bg-[#FFFDF9] text-[#282421]'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#211A16]">Your Name *</label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Full name"
                  className="mt-1 w-full rounded-xl border border-[#593B2C]/15 bg-[#FFFDF9] px-3.5 py-2.5 text-sm focus:border-[#C88A4A] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#211A16]">Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Contact phone for order updates"
                  className="mt-1 w-full rounded-xl border border-[#593B2C]/15 bg-[#FFFDF9] px-3.5 py-2.5 text-sm focus:border-[#C88A4A] focus:outline-none"
                />
              </div>

              {orderType !== 'pickup' && (
                <div>
                  <label className="block text-xs font-semibold text-[#211A16]">
                    {orderType === 'dine-in' ? 'Table Number' : 'Delivery Address'}
                  </label>
                  <input
                    type="text"
                    value={tableOrAddress}
                    onChange={(e) => setTableOrAddress(e.target.value)}
                    placeholder={
                      orderType === 'dine-in' ? 'e.g. Table 04' : 'Street, apartment, landmark'
                    }
                    className="mt-1 w-full rounded-xl border border-[#593B2C]/15 bg-[#FFFDF9] px-3.5 py-2.5 text-sm focus:border-[#C88A4A] focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#211A16]">
                  Kitchen Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Allergies, sugar preference, cutlery..."
                  className="mt-1 w-full rounded-xl border border-[#593B2C]/15 bg-[#FFFDF9] px-3.5 py-2 text-sm focus:border-[#C88A4A] focus:outline-none"
                />
              </div>

              {errorMsg && (
                <p className="rounded-xl bg-red-50 px-3 py-2 text-xs text-red-700">{errorMsg}</p>
              )}
            </form>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 rounded-2xl border border-[#593B2C]/10 bg-[#FFFDF9] p-3.5 shadow-xs"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 shrink-0 rounded-xl object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-serif text-sm font-bold text-[#211A16]">{item.name}</h4>
                        <p className="text-xs text-[#593B2C]/75">
                          {currencySymbol}
                          {item.price} each
                        </p>
                        {item.note && (
                          <p className="mt-0.5 text-[11px] italic text-[#C88A4A]">
                            Note: {item.note}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="text-[#282421]/45 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center gap-2 rounded-full border border-[#593B2C]/15 px-2 py-0.5">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 text-[#593B2C]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="text-xs font-semibold">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 text-[#593B2C]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="text-sm font-bold text-[#211A16]">
                        {currencySymbol}
                        {item.price * item.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Totals */}
        {items.length > 0 && !receipt && (
          <div className="border-t border-[#593B2C]/12 bg-[#FFFDF9] p-6 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#282421]/75">
                <span>Subtotal</span>
                <span>
                  {currencySymbol}
                  {subtotal}
                </span>
              </div>
              <div className="flex justify-between text-[#282421]/75">
                <span>Estimated Taxes (5%)</span>
                <span>
                  {currencySymbol}
                  {estimatedTax}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#593B2C]/10 pt-2 font-serif text-lg font-bold text-[#211A16]">
                <span>Total</span>
                <span>
                  {currencySymbol}
                  {grandTotal}
                </span>
              </div>
            </div>

            {checkoutOpen ? (
              <button
                type="submit"
                form="cafex-checkout-form"
                disabled={submitting}
                className="w-full rounded-full bg-[#593B2C] py-3.5 text-sm font-semibold text-[#FFFDF9] transition hover:bg-[#211A16] disabled:opacity-60"
              >
                {submitting ? 'Submitting Order...' : `Confirm Order · ${currencySymbol}${grandTotal}`}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setCheckoutOpen(true)}
                className="w-full rounded-full bg-[#593B2C] py-3.5 text-sm font-semibold text-[#FFFDF9] transition hover:bg-[#211A16]"
              >
                Proceed to Order Checkout
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
};
