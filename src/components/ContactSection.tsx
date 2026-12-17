import React, { useState } from 'react';
import { Clock, Mail, MapPin, Phone, Search, Send } from 'lucide-react';
import { BRAND_CONFIG } from '../data/catalog';
import { Reveal } from './Reveal';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState('2');
  const [preferredTime, setPreferredTime] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const [lookupCode, setLookupCode] = useState('');
  const [lookupResult, setLookupResult] = useState<string | null>(null);

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setSending(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, guests, preferredTime, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: 'err', text: data.error || 'Unable to submit request.' });
      } else {
        setFeedback({
          type: 'ok',
          text: `${data.message} Reference: ${data.id}`,
        });
        setName('');
        setEmail('');
        setPhone('');
        setPreferredTime('');
        setMessage('');
      }
    } catch {
      setFeedback({
        type: 'err',
        text: 'Could not reach the CAFEX API server. Please ensure the backend is running.',
      });
    } finally {
      setSending(false);
    }
  };

  const handleOrderLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lookupCode.trim()) return;
    setLookupResult('Checking order...');
    try {
      const res = await fetch(`/api/orders/${encodeURIComponent(lookupCode.trim())}`);
      const data = await res.json();
      if (!res.ok) {
        setLookupResult(data.error || 'Order code not found.');
      } else {
        setLookupResult(
          `${data.orderCode}: ${data.status} (${data.orderType} · ${data.currencySymbol}${data.total})`
        );
      }
    } catch {
      setLookupResult('Unable to reach order status endpoint.');
    }
  };

  return (
    <section id="contact" className="bg-[#F8F3EA] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Info & Order Tracker */}
          <div className="lg:col-span-5 space-y-8">
            <Reveal>
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C88A4A]">
                  Visit & Connect
                </span>
                <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#211A16] sm:text-4xl">
                  Save a Table or Say Hello.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#282421]/80">
                  Planning a coffee catch-up, group platter order, or quiet work session? Reach out
                  to our café desk directly.
                </p>
              </div>
            </Reveal>

            <div className="space-y-4 rounded-3xl border border-[#593B2C]/12 bg-[#FFFDF9] p-6 shadow-xs">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C88A4A]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#593B2C]">
                    Café Location
                  </p>
                  <p className="mt-0.5 text-sm text-[#211A16]">
                    {BRAND_CONFIG.contact.addressLine}
                  </p>
                  <p className="text-xs text-[#282421]/70">{BRAND_CONFIG.contact.cityLine}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C88A4A]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#593B2C]">
                    Opening Hours
                  </p>
                  <p className="mt-0.5 text-sm text-[#211A16]">{BRAND_CONFIG.contact.hours}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#C88A4A]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#593B2C]">
                    Phone
                  </p>
                  <p className="mt-0.5 text-sm text-[#211A16]">{BRAND_CONFIG.contact.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#C88A4A]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#593B2C]">
                    Email
                  </p>
                  <p className="mt-0.5 text-sm text-[#211A16]">{BRAND_CONFIG.contact.email}</p>
                </div>
              </div>
            </div>

            {/* Live Order Status Tracker */}
            <form
              onSubmit={handleOrderLookup}
              className="rounded-3xl border border-[#593B2C]/12 bg-[#FFFDF9] p-6 shadow-xs"
            >
              <p className="font-serif text-lg font-bold text-[#211A16]">Track Your Order</p>
              <p className="mt-1 text-xs text-[#282421]/70">
                Enter your confirmation code (e.g. CFX-...) to view kitchen status.
              </p>
              <div className="mt-3 flex gap-2">
                <input
                  type="text"
                  value={lookupCode}
                  onChange={(e) => setLookupCode(e.target.value)}
                  placeholder="Enter order code"
                  className="flex-1 rounded-full border border-[#593B2C]/15 bg-[#F8F3EA]/70 px-4 py-2 text-xs text-[#211A16] focus:border-[#C88A4A] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#593B2C] px-4 py-2 text-xs font-semibold text-[#FFFDF9] hover:bg-[#211A16]"
                >
                  <Search className="h-3.5 w-3.5" />
                  Track
                </button>
              </div>
              {lookupResult && (
                <p className="mt-2.5 text-xs font-medium text-[#593B2C]">{lookupResult}</p>
              )}
            </form>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleInquirySubmit}
              className="rounded-[2rem] border border-[#593B2C]/12 bg-[#FFFDF9] p-7 sm:p-10 shadow-[0_24px_60px_-32px_rgba(33,26,22,0.22)] space-y-5"
            >
              <h3 className="font-serif text-2xl font-bold text-[#211A16]">
                Table Reservation & Catering Inquiry
              </h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#211A16]">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-xl border border-[#593B2C]/15 bg-[#F8F3EA]/55 px-4 py-3 text-sm focus:border-[#C88A4A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#211A16]">Email *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-[#593B2C]/15 bg-[#F8F3EA]/55 px-4 py-3 text-sm focus:border-[#C88A4A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold text-[#211A16]">Phone</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Contact number"
                    className="mt-1.5 w-full rounded-xl border border-[#593B2C]/15 bg-[#F8F3EA]/55 px-4 py-3 text-sm focus:border-[#C88A4A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#211A16]">Party Size</label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#593B2C]/15 bg-[#F8F3EA]/55 px-4 py-3 text-sm focus:border-[#C88A4A] focus:outline-none"
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="6">6+ Guests</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#211A16]">
                    Preferred Time
                  </label>
                  <input
                    type="text"
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    placeholder="e.g. Today 6:30 PM"
                    className="mt-1.5 w-full rounded-xl border border-[#593B2C]/15 bg-[#F8F3EA]/55 px-4 py-3 text-sm focus:border-[#C88A4A] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#211A16]">Message *</label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your visit, dietary preference, or group combo inquiry..."
                  className="mt-1.5 w-full rounded-xl border border-[#593B2C]/15 bg-[#F8F3EA]/55 px-4 py-3 text-sm focus:border-[#C88A4A] focus:outline-none"
                />
              </div>

              {feedback && (
                <p
                  className={`rounded-xl px-4 py-3 text-xs font-medium ${
                    feedback.type === 'ok'
                      ? 'bg-emerald-50 text-emerald-800'
                      : 'bg-red-50 text-red-700'
                  }`}
                >
                  {feedback.text}
                </p>
              )}

              <button
                type="submit"
                disabled={sending}
                className="inline-flex items-center gap-2 rounded-full bg-[#593B2C] px-7 py-3.5 text-sm font-semibold text-[#FFFDF9] transition hover:bg-[#211A16] disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {sending ? 'Sending Request...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
