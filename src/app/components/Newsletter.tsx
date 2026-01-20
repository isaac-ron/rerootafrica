import { Mail, ArrowRight } from 'lucide-react';
import { useState } from 'react';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock submission
    setIsSubmitted(true);
    setTimeout(() => {
      setEmail('');
      setIsSubmitted(false);
    }, 3000);
  };

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-br from-[#4B3621] to-[#5D4530]">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-20 h-20 bg-[#F5A623] rounded-full mb-8">
          <Mail className="w-10 h-10 text-[#4B3621]" />
        </div>

        {/* Heading */}
        <h2
          className="text-4xl sm:text-5xl lg:text-6xl text-white mb-6"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Join the ReRoot Community
        </h2>
        <p
          className="text-lg sm:text-xl text-white/80 mb-12 max-w-2xl mx-auto"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Get weekly stories, podcast updates, and exclusive insights delivered
          straight to your inbox
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="max-w-xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="flex-1 px-6 py-4 rounded-full bg-white/10 backdrop-blur-sm border-2 border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-[#F5A623] transition-all"
              style={{ fontFamily: "'Inter', sans-serif" }}
            />
            <button
              type="submit"
              disabled={isSubmitted}
              className="inline-flex items-center justify-center gap-3 bg-[#F5A623] hover:bg-[#E09515] text-[#4B3621] px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {isSubmitted ? (
                <span>Subscribed! ✓</span>
              ) : (
                <>
                  <span>Subscribe</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </div>
          <p
            className="text-sm text-white/60 mt-4"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            We respect your privacy. Unsubscribe at any time.
          </p>
        </form>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mt-16 pt-16 border-t border-white/20">
          <div>
            <div
              className="text-3xl sm:text-4xl text-[#F5A623] mb-2"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              10K+
            </div>
            <div
              className="text-sm text-white/70"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Subscribers
            </div>
          </div>
          <div>
            <div
              className="text-3xl sm:text-4xl text-[#F5A623] mb-2"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Weekly
            </div>
            <div
              className="text-sm text-white/70"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Updates
            </div>
          </div>
          <div>
            <div
              className="text-3xl sm:text-4xl text-[#F5A623] mb-2"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              0 Spam
            </div>
            <div
              className="text-sm text-white/70"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Guaranteed
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
