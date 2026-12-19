import { useState } from 'react';
import { Mail, Check, Gift } from 'lucide-react';
import { toast } from 'react-toastify';

const NewsletterSection = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubscribed(true);
      setIsLoading(false);
      toast.success('Successfully subscribed to our newsletter!');
      setEmail('');
    }, 1500);
  };

  const benefits = [
    'Exclusive deals and early access',
    'Weekly roundup of best offers',
    'Price drop alerts for your wishlist',
    'Expert buying guides and tips'
  ];

  return (
    <section className="py-16 md:py-20 bg-gradient-to-br from-primary-700 via-primary-600 to-sky-700 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.08] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />
      <div className="absolute -bottom-24 right-0 w-[520px] h-[320px] bg-sky-300/15 blur-3xl rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <div className="w-14 h-14 bg-white/15 border border-white/25 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-5">
              <Gift className="w-7 h-7 text-white" strokeWidth={1.85} />
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
              Never Miss a Great Deal Again!
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Join over 15,000 smart shoppers and get the best deals delivered straight to your inbox.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Benefits */}
            <div className="text-left">
              <h3 className="text-2xl font-display font-bold text-white mb-6">
                What you'll get:
              </h3>
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-center text-primary-100">
                    <div className="w-6 h-6 bg-emerald-400/20 border border-emerald-300/40 rounded-full flex items-center justify-center mr-3.5 flex-shrink-0">
                      <Check className="w-3.5 h-3.5 text-emerald-200" strokeWidth={2.5} />
                    </div>
                    <span className="text-lg">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Subscription Form */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
              {!isSubscribed ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="newsletter-email" className="block text-white font-semibold mb-3">
                      Your Email Address
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        id="newsletter-email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your.email@example.com"
                        className="w-full px-6 py-4 pl-14 bg-white/20 border border-white/30 rounded-xl text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transition-all duration-200"
                        required
                      />
                      <Mail className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-white/70" strokeWidth={1.85} />
                    </div>
                  </div>
                  
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-white text-primary-600 font-bold py-4 px-8 rounded-xl hover:bg-primary-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 disabled:transform-none"
                  >
                    {isLoading ? (
                      <div className="flex items-center justify-center">
                        <div className="w-5 h-5 border-2 border-primary-600 border-t-transparent rounded-full animate-spin mr-2" />
                        Subscribing...
                      </div>
                    ) : (
                      'Subscribe Now - It\'s Free!'
                    )}
                  </button>
                  
                  <p className="text-sm text-primary-200 text-center">
                    No spam, unsubscribe anytime. We respect your privacy.
                  </p>
                </form>
              ) : (
                <div className="text-center py-8">
                  <div className="w-14 h-14 bg-emerald-400/20 border border-emerald-300/40 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Check className="w-7 h-7 text-emerald-200" strokeWidth={2.5} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    Welcome to the family!
                  </h3>
                  <p className="text-primary-100">
                    Check your email for a confirmation link and your first exclusive deal.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
