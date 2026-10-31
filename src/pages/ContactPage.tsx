import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, ChevronDown, ChevronUp, AlertCircle } from 'lucide-react';

const FAQS = [
  {
    q: 'How should I store and reheat my croissants?',
    a: 'Enjoy on the morning of purchase for the most delicate lamination. If saving for the next day, preheat your oven to 175°C (350°F), warm the croissant on a baking sheet for 3–4 minutes, and let cool for 2 minutes before serving. Never microwave laminated pastries.'
  },
  {
    q: 'How long does your heirloom sourdough stay fresh?',
    a: 'Because our bread is naturally leavened with wild starter and high hydration, it naturally stays fresh for 4 to 6 days. Store cut-side down on a wooden cutting board or in a linen bread bag. Do not store in plastic or in the refrigerator.'
  },
  {
    q: 'How far in advance should I order custom celebration cakes?',
    a: 'Our Haute Patisserie entremets and large wedding celebration cakes require a minimum of 48 hours advance notice, as our layering and mirror glazes require 24 hours of setting in cold temperature.'
  },
  {
    q: 'Do you offer gluten-free bread or pastries?',
    a: 'While our long 72-hour cold fermentation breaks down gluten structures making our loaves substantially easier to digest for those with sensitivities, all our items are baked in an atelier that processes heritage wheat, rye, and spelt. We do not recommend for individuals with celiac disease.'
  }
];

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    inquiryType: 'Boutique Orders',
    message: '',
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const validate = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = 'Please provide your name.';
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = 'A valid email address is required.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errors.message = 'Please enter a message (at least 10 characters).';
    }
    return errors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  const handleResetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      inquiryType: 'Boutique Orders',
      message: '',
    });
    setIsSubmitted(false);
  };

  return (
    <div className="py-12 sm:py-16 bg-[#FFF8F0] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-[#C89558] font-semibold block mb-2">
            Dialogue with Lumière
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#201612] tracking-tight mb-4">
            Visit & Contact Us
          </h1>
          <p className="text-sm text-[#39251F]/75 leading-relaxed">
            Whether inquiring about wedding entremets, private masterclasses, or bespoke morning
            pastry orders for corporate salons, our atelier concierge is at your service.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 mb-20">
          {/* Left Column: Validated Contact Form */}
          <div className="lg:col-span-7 bg-[#FAF3EA] rounded-2xl p-6 sm:p-10 border border-[#E9D8C5] shadow-sm">
            <h2 className="font-serif text-2xl font-bold text-[#201612] mb-1">
              Send an Inquiry
            </h2>
            <p className="text-xs text-[#39251F]/70 mb-6">
              Inquiries are answered within 24 hours during working days.
            </p>

            {isSubmitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-[#201612]">
                  Message Received with Gratitude
                </h3>
                <p className="text-xs text-[#39251F]/80 max-w-sm mx-auto leading-relaxed">
                  Thank you, <strong>{formData.name}</strong>. Our atelier manager has received your
                  inquiry regarding <em>{formData.inquiryType}</em> and will follow up with you at <strong>{formData.email}</strong> shortly.
                </p>
                <div className="pt-4">
                  <button
                    onClick={handleResetForm}
                    className="px-6 py-2.5 bg-[#201612] hover:bg-[#C89558] text-[#FFF8F0] text-xs font-semibold uppercase tracking-wider rounded transition-colors cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-[#201612] block mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (formErrors.name) setFormErrors({ ...formErrors, name: '' });
                      }}
                      placeholder="e.g., Julien Moreau"
                      className="w-full p-2.5 bg-[#FFF8F0] border border-[#E9D8C5] rounded text-xs text-[#201612] focus:outline-none focus:border-[#C89558]"
                    />
                    {formErrors.name && (
                      <p className="text-[11px] text-rose-600 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {formErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="text-xs font-medium text-[#201612] block mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (formErrors.email) setFormErrors({ ...formErrors, email: '' });
                      }}
                      placeholder="e.g., julien@domain.fr"
                      className="w-full p-2.5 bg-[#FFF8F0] border border-[#E9D8C5] rounded text-xs text-[#201612] focus:outline-none focus:border-[#C89558]"
                    />
                    {formErrors.email && (
                      <p className="text-[11px] text-rose-600 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {formErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-[#201612] block mb-1">
                      Phone Number (optional)
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+33 (0) 6 00 00 00"
                      className="w-full p-2.5 bg-[#FFF8F0] border border-[#E9D8C5] rounded text-xs text-[#201612] focus:outline-none focus:border-[#C89558]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-[#201612] block mb-1">
                      Inquiry Category
                    </label>
                    <select
                      value={formData.inquiryType}
                      onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                      className="w-full p-2.5 bg-[#FFF8F0] border border-[#E9D8C5] rounded text-xs text-[#201612] focus:outline-none focus:border-[#C89558]"
                    >
                      <option value="Boutique Orders">Boutique & Advance Pre-orders</option>
                      <option value="Wedding / Celebration Cakes">Wedding & Celebration Entremets</option>
                      <option value="Private Masterclass">Sourdough & Viennoiserie Masterclasses</option>
                      <option value="Press / Wholesale">Press, Collaborations & Wholesale</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-medium text-[#201612] block mb-1">
                    Your Message *
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (formErrors.message) setFormErrors({ ...formErrors, message: '' });
                    }}
                    placeholder="Tell us about your event, quantity requirements, dates, or specific dietary questions..."
                    className="w-full p-2.5 bg-[#FFF8F0] border border-[#E9D8C5] rounded text-xs text-[#201612] focus:outline-none focus:border-[#C89558]"
                  />
                  {formErrors.message && (
                    <p className="text-[11px] text-rose-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {formErrors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-[#201612] hover:bg-[#C89558] text-[#FFF8F0] text-xs font-semibold uppercase tracking-wider rounded transition-all active:scale-[0.99] disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer shadow"
                >
                  <Send className="w-3.5 h-3.5 text-[#C89558]" />
                  <span>{isSubmitting ? 'Transmitting Message...' : 'Submit Inquiry'}</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Atelier Locations & Hours */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="p-6 bg-[#FAF3EA] rounded-2xl border border-[#E9D8C5] shadow-sm space-y-4">
              <h3 className="font-serif text-xl font-bold text-[#201612] flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#C89558]" />
                <span>Flagship Paris Atelier</span>
              </h3>
              <p className="text-xs text-[#39251F]/80">
                14 Rue Saint-Honoré, 75001 Paris, France
              </p>
              <div className="pt-2 border-t border-[#E9D8C5]/60 text-xs text-[#39251F]/70 space-y-1">
                <p>Telephone: +33 (0) 1 42 68 55 00</p>
                <p>Direct Email: concierge@lumierebakery.fr</p>
                <p>Mon–Fri: 07:00 – 19:00 · Sat–Sun: 07:30 – 18:30</p>
              </div>
            </div>

            <div className="p-6 bg-[#FAF3EA] rounded-2xl border border-[#E9D8C5] shadow-sm space-y-4">
              <h3 className="font-serif text-xl font-bold text-[#201612] flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#C89558]" />
                <span>London Mayfair Salons</span>
              </h3>
              <p className="text-xs text-[#39251F]/80">
                42 Baker Street, Marylebone, London W1U 7AH
              </p>
              <div className="pt-2 border-t border-[#E9D8C5]/60 text-xs text-[#39251F]/70 space-y-1">
                <p>Telephone: +44 (0) 20 7946 0912</p>
                <p>Direct Email: mayfair@lumierebakery.fr</p>
                <p>Daily Service: 07:30 – 18:00</p>
              </div>
            </div>

            <div className="p-6 bg-[#201612] text-[#FFF8F0] rounded-2xl border border-[#39251F] shadow-sm">
              <h4 className="font-serif text-lg font-medium text-[#FFF8F0] mb-1">
                Special Dietary Notice
              </h4>
              <p className="text-xs text-[#FFF8F0]/70 leading-relaxed">
                We take allergies seriously. While we carefully segregate nut-free and dairy-free
                creations, our kitchen processes tree nuts, eggs, and dairy. Please alert us when ordering.
              </p>
            </div>
          </div>
        </div>

        {/* FAQ Accordion Section */}
        <div className="max-w-3xl mx-auto pt-8 border-t border-[#E9D8C5]">
          <div className="text-center mb-10">
            <span className="text-xs uppercase tracking-[0.3em] text-[#C89558] font-semibold block mb-1">
              Knowledge
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#201612]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-xl bg-[#FAF3EA] border border-[#E9D8C5] overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-serif text-base sm:text-lg font-semibold text-[#201612]">
                      {faq.q}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#C89558] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#39251F]/60 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#39251F]/80 leading-relaxed border-t border-[#E9D8C5]/50 animate-fadeIn">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
