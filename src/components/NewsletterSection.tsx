import React, { useState } from 'react';
import { Mail, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';

export const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const validateEmail = (val: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim()) {
      setError('Please provide your email address.');
      return;
    }

    if (!validateEmail(email.trim())) {
      setError('Please enter a valid email address (e.g., baker@lumiere.fr).');
      return;
    }

    setIsLoading(true);
    // Simulate brief polished client verification
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 600);
  };

  return (
    <section className="py-20 bg-[#201612] text-[#FFF8F0] relative overflow-hidden">
      {/* Subtle ambient golden radial backdrop */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#C89558]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <span className="text-xs uppercase tracking-[0.3em] text-[#C89558] font-semibold block mb-2">
          The Baker's Journal
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl text-[#FFF8F0] tracking-tight mb-4">
          Receive The Dawn Dispatch
        </h2>
        <p className="text-sm sm:text-base text-[#FFF8F0]/70 max-w-xl mx-auto mb-8 font-normal leading-relaxed">
          Subscribers receive early access to seasonal pastry drops, private masterclass
          announcements, and traditional sourdough fermentation notes from Head Baker Julian.
        </p>

        {isSubmitted ? (
          <div className="bg-[#FFF8F0]/10 border border-[#C89558]/50 rounded-xl p-8 max-w-md mx-auto animate-fadeIn">
            <CheckCircle2 className="w-10 h-10 text-[#C89558] mx-auto mb-3" />
            <h3 className="font-serif text-2xl font-medium text-[#FFF8F0] mb-1">
              Bienvenue dans la Famille
            </h3>
            <p className="text-xs text-[#FFF8F0]/80">
              A private confirmation has been delivered to <strong>{email}</strong>.
              Your 10% welcome privilege code is enclosed.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row items-stretch gap-2.5">
              <div className="relative flex-1">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Enter your email address"
                  className="w-full px-4 py-3.5 pl-10 bg-[#FAF3EA]/10 border border-[#FFF8F0]/20 rounded text-sm text-[#FFF8F0] placeholder-[#FFF8F0]/40 focus:outline-none focus:border-[#C89558] transition-colors"
                  aria-label="Email for newsletter subscription"
                />
                <Mail className="w-4 h-4 text-[#FFF8F0]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="px-6 py-3.5 bg-[#C89558] hover:bg-[#B78245] text-[#201612] font-semibold text-xs uppercase tracking-wider rounded transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer shrink-0"
              >
                <span>{isLoading ? 'Confirming...' : 'Subscribe'}</span>
                {!isLoading && <ArrowRight className="w-3.5 h-3.5" />}
              </button>
            </div>

            {/* Validation Feedback */}
            {error && (
              <div className="mt-3 flex items-center justify-center gap-1.5 text-xs text-rose-300">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <p className="mt-4 text-[11px] text-[#FFF8F0]/50">
              Zero spam. Dispatches sent fortnightly on Sunday mornings. Unsubscribe anytime.
            </p>
          </form>
        )}
      </div>
    </section>
  );
};
