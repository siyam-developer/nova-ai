import React, { useState } from 'react';
import { PLANS } from '../constants';
import { Check } from 'lucide-react';

const Pricing: React.FC = () => {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section id="pricing" className="py-24 bg-dark-950 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Simple Pricing</h2>
          <p className="text-gray-400 mb-8">Start for free, upgrade as you grow.</p>
          
          {/* Toggle */}
          <div className="flex items-center justify-center gap-4">
            <span className={`text-sm ${!isAnnual ? 'text-white font-medium' : 'text-gray-500'}`}>Monthly</span>
            <button 
              onClick={() => setIsAnnual(!isAnnual)}
              className="w-14 h-8 bg-dark-800 border border-white/10 rounded-full relative transition-colors focus:outline-none"
            >
              <div className={`absolute top-1 left-1 w-6 h-6 bg-primary-500 rounded-full transition-transform duration-300 ${isAnnual ? 'translate-x-6' : ''}`}></div>
            </button>
            <span className={`text-sm ${isAnnual ? 'text-white font-medium' : 'text-gray-500'}`}>Yearly <span className="text-xs text-green-400">(Save 20%)</span></span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {PLANS.map((plan) => (
            <div 
              key={plan.id}
              className={`relative p-8 rounded-2xl border transition-all duration-300 ${
                plan.recommended 
                  ? 'bg-white/5 border-primary-500 shadow-[0_0_30px_rgba(14,165,233,0.15)] transform md:-translate-y-4' 
                  : 'bg-dark-900/50 border-white/10 hover:border-white/20'
              }`}
            >
              {plan.recommended && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-primary-500 to-secondary-500 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wide">
                  Most Popular
                </div>
              )}
              
              <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
              <div className="flex items-end gap-1 mb-6">
                <span className="text-4xl font-bold font-display">
                  ${isAnnual ? plan.price.yearly : plan.price.monthly}
                </span>
                <span className="text-gray-500 text-sm mb-1">
                  /{isAnnual ? 'year' : 'month'}
                </span>
              </div>
              
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm text-gray-300">
                    <div className="w-5 h-5 rounded-full bg-primary-500/20 flex items-center justify-center text-primary-400 shrink-0">
                      <Check size={12} />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <button className={`w-full py-3 rounded-xl font-semibold transition-all ${
                plan.recommended
                  ? 'bg-primary-600 hover:bg-primary-500 text-white shadow-lg'
                  : 'bg-white/10 hover:bg-white/20 text-white'
              }`}>
                Choose {plan.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;