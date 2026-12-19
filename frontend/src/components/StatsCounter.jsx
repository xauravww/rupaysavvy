import { useState, useEffect, useRef } from 'react';
import { TrendingUp, Users, IndianRupee, Star } from 'lucide-react';

const StatsCounter = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState({
    deals: 0,
    users: 0,
    savings: 0,
    rating: 0
  });
  
  const sectionRef = useRef(null);

  const stats = [
    {
      id: 'deals',
      icon: TrendingUp,
      label: 'Active Deals',
      target: 1250,
      suffix: '+',
      color: 'text-sky-600 bg-sky-50 border-sky-100'
    },
    {
      id: 'users',
      icon: Users,
      label: 'Happy Shoppers',
      target: 15000,
      suffix: '+',
      color: 'text-emerald-600 bg-emerald-50 border-emerald-100'
    },
    {
      id: 'savings',
      icon: IndianRupee,
      label: 'Money Saved',
      target: 2500000,
      prefix: '₹',
      suffix: '+',
      color: 'text-amber-600 bg-amber-50 border-amber-100'
    },
    {
      id: 'rating',
      icon: Star,
      label: 'Average Rating',
      target: 4.8,
      suffix: '/5',
      decimal: true,
      color: 'text-slate-700 bg-slate-100 border-slate-200'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          animateCounters();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  const animateCounters = () => {
    stats.forEach((stat) => {
      const duration = 2000; // 2 seconds
      const steps = 60;
      const increment = stat.target / steps;
      let current = 0;
      
      const timer = setInterval(() => {
        current += increment;
        if (current >= stat.target) {
          current = stat.target;
          clearInterval(timer);
        }
        
        setCounts(prev => ({
          ...prev,
          [stat.id]: stat.decimal ? current.toFixed(1) : Math.floor(current)
        }));
      }, duration / steps);
    });
  };

  const formatNumber = (num, stat) => {
    if (stat.id === 'savings') {
      return (num / 100000).toFixed(1) + 'L'; // Convert to lakhs
    }
    if (stat.decimal) {
      return parseFloat(num).toFixed(1);
    }
    return num.toLocaleString();
  };

  return (
    <section ref={sectionRef} className="py-16 bg-gradient-to-r from-neutral-50 to-neutral-100">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-neutral-800 mb-4">
            Our Impact in Numbers
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Join thousands of smart shoppers who trust Rupay Savvy for the best deals and savings.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={stat.id}
                className="text-center group"
              >
                <div className="bg-white rounded-2xl p-6 md:p-8 border border-neutral-200/80 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                  <div className={`w-12 h-12 mx-auto mb-4 border rounded-xl flex items-center justify-center ${stat.color}`}>
                    <IconComponent className="w-6 h-6" strokeWidth={1.85} />
                  </div>
                  
                  <div className="text-3xl md:text-4xl font-bold text-neutral-800 mb-2">
                    {stat.prefix && <span className="text-2xl">{stat.prefix}</span>}
                    {formatNumber(counts[stat.id], stat)}
                    {stat.suffix && <span className="text-2xl">{stat.suffix}</span>}
                  </div>
                  
                  <p className="text-neutral-600 font-medium">
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StatsCounter;
