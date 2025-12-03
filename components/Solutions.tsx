import React from 'react';
import { SOLUTIONS } from '../constants';
import { ArrowRight } from 'lucide-react';

const Solutions: React.FC = () => {
  return (
    <section id="solutions" className="py-24 bg-dark-950 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-16">
          <span className="text-secondary-400 font-semibold tracking-wider uppercase text-sm">Solutions</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold mt-2">
            Built for every <span className="gradient-text">industry</span>
          </h2>
        </div>

        <div className="space-y-24">
          {SOLUTIONS.map((solution, index) => (
            <div 
              key={solution.id} 
              className={`flex flex-col md:flex-row items-center gap-12 ${
                index % 2 === 1 ? 'md:flex-row-reverse' : ''
              }`}
            >
              <div className="w-full md:w-1/2">
                <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl group">
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-transparent to-transparent opacity-60 z-10"></div>
                  <img 
                    src={solution.image} 
                    alt={solution.title} 
                    className="w-full h-[400px] object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Floating badge */}
                  <div className="absolute top-6 left-6 z-20 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/10 rounded-full text-sm font-semibold text-white">
                    {solution.category}
                  </div>
                </div>
              </div>

              <div className="w-full md:w-1/2">
                <h3 className="text-3xl font-bold mb-4">{solution.title}</h3>
                <p className="text-gray-400 text-lg leading-relaxed mb-8">
                  {solution.description}
                </p>
                <a href="#" className="inline-flex items-center gap-2 text-primary-400 font-semibold hover:text-primary-300 transition-colors group">
                  Learn more about {solution.category} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solutions;