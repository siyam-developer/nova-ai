import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Features from './components/Features';
import Solutions from './components/Solutions';
import Demo from './components/Demo';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import { TESTIMONIALS } from './constants';
import { Star, Mail, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const LandingPage: React.FC = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <Solutions />
        <Demo />
        <Pricing />
        
        {/* Testimonials Section */}
        <section className="py-24 bg-dark-950 border-t border-white/5 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl -z-10"></div>
          <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-secondary-500/5 rounded-full blur-3xl -z-10"></div>

          <div className="container mx-auto px-6">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-center mb-16">
              Loved by <span className="gradient-text">innovators</span>
            </h2>

            <div className="relative max-w-5xl mx-auto">
                {/* Navigation Buttons (Desktop) */}
                <div className="absolute top-1/2 -left-4 md:-left-16 transform -translate-y-1/2 z-10 hidden md:block">
                    <button 
                        onClick={prevTestimonial} 
                        className="p-3 rounded-full bg-dark-800/50 hover:bg-dark-800 border border-white/10 text-white transition-all hover:scale-110 backdrop-blur-sm group"
                        aria-label="Previous testimonial"
                    >
                        <ChevronLeft size={24} className="group-hover:-translate-x-0.5 transition-transform" />
                    </button>
                </div>
                <div className="absolute top-1/2 -right-4 md:-right-16 transform -translate-y-1/2 z-10 hidden md:block">
                    <button 
                        onClick={nextTestimonial} 
                        className="p-3 rounded-full bg-dark-800/50 hover:bg-dark-800 border border-white/10 text-white transition-all hover:scale-110 backdrop-blur-sm group"
                        aria-label="Next testimonial"
                    >
                        <ChevronRight size={24} className="group-hover:translate-x-0.5 transition-transform" />
                    </button>
                </div>

                {/* Carousel Content */}
                <div className="overflow-hidden min-h-[400px] flex items-center justify-center">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentTestimonial}
                            initial={{ opacity: 0, y: 20, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -20, scale: 0.95 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            className="w-full"
                        >
                            <div className="flex flex-col items-center text-center p-8 md:p-12 rounded-3xl bg-gradient-to-b from-dark-900 to-dark-950 border border-white/5 shadow-2xl relative">
                               {/* Decorative quote mark */}
                               <div className="absolute top-8 left-8 text-white/5 hidden md:block">
                                  <Quote size={80} fill="currentColor" />
                               </div>

                               {/* Avatar */}
                               <div className="relative mb-8">
                                    <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-primary-500 to-secondary-500 shadow-lg shadow-primary-500/20">
                                         <img 
                                            src={TESTIMONIALS[currentTestimonial].image} 
                                            alt={TESTIMONIALS[currentTestimonial].name} 
                                            className="w-full h-full rounded-full object-cover border-4 border-dark-900" 
                                         />
                                    </div>
                                    <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-dark-800 rounded-full flex items-center justify-center border border-white/10 text-primary-400 shadow-lg">
                                        <Quote size={16} fill="currentColor" />
                                    </div>
                               </div>

                               {/* Stars */}
                               <div className="flex gap-1.5 text-yellow-400 mb-8">
                                    {[...Array(5)].map((_, i) => (
                                         <Star 
                                            key={i} 
                                            size={20} 
                                            fill={i < TESTIMONIALS[currentTestimonial].rating ? "currentColor" : "none"} 
                                            className={i < TESTIMONIALS[currentTestimonial].rating ? "" : "text-gray-700"}
                                        />
                                    ))}
                               </div>

                               {/* Content */}
                               <p className="text-xl md:text-3xl text-gray-200 mb-10 font-medium italic leading-relaxed max-w-3xl font-display">
                                    "{TESTIMONIALS[currentTestimonial].content}"
                               </p>

                               {/* Author */}
                                <div>
                                  <h4 className="font-bold text-xl text-white tracking-wide">{TESTIMONIALS[currentTestimonial].name}</h4>
                                  <p className="text-primary-400 font-medium mt-1">{TESTIMONIALS[currentTestimonial].role} @ {TESTIMONIALS[currentTestimonial].company}</p>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Dots / Controls Mobile */}
                <div className="flex justify-center items-center gap-4 mt-8">
                    <button onClick={prevTestimonial} className="md:hidden p-2 text-gray-400 hover:text-white"><ChevronLeft /></button>
                    <div className="flex gap-2">
                        {TESTIMONIALS.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => setCurrentTestimonial(idx)}
                                className={`h-1.5 rounded-full transition-all duration-300 ${
                                    idx === currentTestimonial ? 'bg-gradient-to-r from-primary-500 to-secondary-500 w-8' : 'bg-white/10 w-2 hover:bg-white/20'
                                }`}
                                aria-label={`Go to slide ${idx + 1}`}
                            />
                        ))}
                    </div>
                    <button onClick={nextTestimonial} className="md:hidden p-2 text-gray-400 hover:text-white"><ChevronRight /></button>
                </div>
            </div>
          </div>
        </section>

        <FAQ />

        {/* Newsletter Section */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-900 to-dark-950"></div>
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
          
          <div className="container mx-auto px-6 relative z-10 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm mb-6 text-white">
              <Mail size={32} />
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-white">Stay ahead of the curve</h2>
            <p className="text-primary-100 mb-8 max-w-lg mx-auto">
              Join 50,000+ developers and businesses receiving the latest AI insights and product updates.
            </p>
            
            <form className="max-w-md mx-auto flex gap-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-5 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder-primary-200/50 focus:outline-none focus:border-white focus:bg-white/20 backdrop-blur-sm transition-all"
                required
              />
              <button 
                type="submit" 
                className="px-6 py-3 rounded-full bg-white text-primary-900 font-bold hover:bg-gray-100 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen font-sans text-white bg-dark-950">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;