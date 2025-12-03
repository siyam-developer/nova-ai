import React from 'react';
import { FEATURES } from '../constants';

const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-dark-900 relative">
        {/* Decorative divider */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
            Everything you need to <span className="text-primary-400">scale</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Our platform provides a comprehensive suite of AI tools designed to automate tasks and enhance creativity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={feature.id}
                className="group p-8 rounded-2xl bg-dark-800/50 border border-white/5 hover:border-primary-500/30 transition-all duration-300 hover:bg-dark-800 hover:-translate-y-1 relative overflow-hidden"
              >
                {/* Hover Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/0 to-secondary-500/0 group-hover:from-primary-500/5 group-hover:to-secondary-500/5 transition-all duration-500"></div>
                
                <div className="w-14 h-14 rounded-xl bg-dark-950 border border-white/10 flex items-center justify-center text-primary-400 mb-6 group-hover:scale-110 group-hover:border-primary-500/30 transition-all duration-300 relative z-10">
                  <Icon size={28} />
                </div>
                
                <h3 className="text-xl font-bold mb-3 text-white relative z-10">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed relative z-10">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;