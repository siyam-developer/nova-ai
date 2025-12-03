import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, PlayCircle } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl animate-blob"></div>
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-secondary-500/20 rounded-full blur-3xl animate-blob animation-delay-2000"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Text Content */}
          <div className="lg:w-1/2 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-8">
                <span className="w-2 h-2 rounded-full bg-primary-400 animate-pulse"></span>
                <span className="text-xs font-medium text-primary-200 uppercase tracking-wider">New Version 2.5 Released</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6">
                Experience the <br />
                <span className="gradient-text">Future of AI</span>
              </h1>
              
              <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Smart, secure, and powerful AI solutions tailored for modern businesses and creators. Unlock potential with a single prompt.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <a 
                  href="#demo" 
                  className="px-8 py-4 rounded-full bg-primary-600 hover:bg-primary-500 text-white font-semibold transition-all shadow-[0_0_20px_rgba(14,165,233,0.3)] hover:shadow-[0_0_30px_rgba(14,165,233,0.5)] flex items-center gap-2 w-full sm:w-auto justify-center"
                >
                  Try for Free <ArrowRight size={20} />
                </a>
                <button className="px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold transition-all backdrop-blur-sm flex items-center gap-2 w-full sm:w-auto justify-center group">
                  <PlayCircle size={20} className="group-hover:text-primary-400 transition-colors" /> Watch Demo
                </button>
              </div>
            </motion.div>
          </div>

          {/* 3D Illustration / Visual */}
          <motion.div 
            className="lg:w-1/2 relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative w-full aspect-square max-w-[500px] mx-auto animate-float">
              {/* Abstract Brain Circuit Grid */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-500/10 to-secondary-500/10 rounded-3xl border border-white/10 backdrop-blur-xl overflow-hidden shadow-2xl">
                 {/* Decorative grid lines */}
                 <div className="absolute inset-0 opacity-20" 
                      style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
                 </div>
                 
                 {/* Glowing Orb Center */}
                 <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-primary-500 rounded-full blur-[60px] opacity-50 animate-pulse"></div>
                 
                 {/* Floating Cards simulating AI processing */}
                 <div className="absolute top-1/4 left-10 p-4 rounded-xl bg-dark-900/80 border border-white/10 shadow-lg backdrop-blur-md transform -rotate-6">
                    <div className="w-32 h-2 bg-gray-700 rounded mb-2"></div>
                    <div className="w-20 h-2 bg-gray-700 rounded"></div>
                 </div>

                 <div className="absolute bottom-1/4 right-10 p-4 rounded-xl bg-dark-900/80 border border-white/10 shadow-lg backdrop-blur-md transform rotate-3">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-secondary-500/50"></div>
                        <div className="w-24 h-2 bg-gray-700 rounded"></div>
                    </div>
                 </div>

                 <div className="absolute top-1/2 right-1/4 p-3 rounded-lg bg-primary-500/20 border border-primary-500/30 backdrop-blur-md">
                    <span className="text-primary-200 text-xs font-mono">Processing...</span>
                 </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;