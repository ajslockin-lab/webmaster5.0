import React, { useState, useEffect } from 'react';
import { ChevronDown, Search, Users, Heart, MapPin, ArrowRight, AlertCircle, X, Phone, LogOut, ShieldCheck } from 'lucide-react';

export const Hero: React.FC = () => {
  const [showCrisis, setShowCrisis] = useState(true);
  const [greeting, setGreeting] = useState("Your Community");

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good Morning");
    else if (hour < 18) setGreeting("Good Afternoon");
    else setGreeting("Good Evening");
  }, []);

  const scrollToDirectory = () => {
    const element = document.getElementById('directory');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleQuickExit = () => {
    window.location.href = "https://www.weather.gov/";
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-16 no-print">
      {/* Safety Quick Exit Button - Critical Feature for Resource Sites */}
      <button 
        onClick={handleQuickExit}
        className="fixed bottom-4 right-4 z-[100] bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full font-bold shadow-2xl border-2 border-white flex items-center gap-2 transition-all hover:scale-105"
        title="Leave this site immediately"
      >
        <LogOut size={20} />
        Quick Exit
      </button>

      {/* Crisis Ribbon */}
      {showCrisis && (
        <div className="absolute top-16 left-0 w-full bg-rose-600 text-white z-40 animate-fade-in-up">
          <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between text-sm font-medium">
            <div className="flex items-center gap-2">
              <AlertCircle size={16} className="animate-pulse" />
              <span>In Crisis? Call <strong>988</strong> for 24/7 Support</span>
            </div>
            <div className="flex items-center gap-4">
              <a href="tel:988" className="hidden sm:flex items-center gap-1 bg-white/20 px-3 py-1 rounded-full hover:bg-white/30 transition-colors">
                <Phone size={12} /> Call Now
              </a>
              <button onClick={() => setShowCrisis(false)} className="hover:bg-white/20 p-1 rounded">
                <X size={14} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Animated Background Blobs */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-300 dark:bg-brand-900/40 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] opacity-50 animate-blob"></div>
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-blue-300 dark:bg-blue-900/40 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] opacity-50 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-32 left-1/3 w-[600px] h-[600px] bg-purple-300 dark:bg-purple-900/40 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] opacity-50 animate-blob animation-delay-4000"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-sm font-medium mb-4 animate-fade-in-up backdrop-blur-md shadow-sm ring-1 ring-slate-900/5">
          <MapPin size={14} className="text-brand-500" />
          <span>Serving Cumming & Forsyth County</span>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-6 animate-fade-in-up" style={{ animationDelay: '0.05s' }}>
          <span className="px-4 py-2 rounded-full text-xs font-semibold bg-brand-50 text-brand-700 border border-brand-100 flex items-center gap-2">
            <ShieldCheck size={14} /> Local-first build
          </span>
          <span className="px-4 py-2 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
            Accessible by design: skip link, font scale, dark mode
          </span>
          <span className="px-4 py-2 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
            Privacy-forward, no trackers
          </span>
        </div>

        <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tight text-slate-900 dark:text-white mb-8 animate-fade-in-up leading-[1.1]" style={{ animationDelay: '0.1s' }}>
          {greeting},<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 via-blue-500 to-purple-600 animate-gradient-x">Cumming.</span>
        </h1>

        <p className="mt-4 max-w-3xl mx-auto text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-12 animate-fade-in-up leading-relaxed font-light" style={{ animationDelay: '0.2s' }}>
          The central hub for <strong>260,000+</strong> residents to find help, offer support, and grow together. From emergency food pantries to youth mentorship in Forsyth County.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <button 
            onClick={scrollToDirectory}
            className="group px-8 py-4 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white font-semibold shadow-lg hover:shadow-brand-500/40 transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-3 text-lg"
          >
            <Search size={20} />
            Find Resources
            <ArrowRight size={18} className="opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all" />
          </button>
          <a href="#submit" className="px-8 py-4 rounded-2xl bg-white/50 dark:bg-slate-800/50 backdrop-blur-md border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold hover:bg-white dark:hover:bg-slate-800 transition-all duration-300 flex items-center justify-center gap-2 text-lg hover:shadow-lg">
            <Heart size={20} className="text-rose-500" />
            Get Involved
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.35s' }}>
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/60 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 backdrop-blur-md shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-300 flex items-center justify-center">
              <Phone size={18} />
            </div>
            <div className="text-left">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 font-bold">Talk to someone</p>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">Call 211 for local services</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/60 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 backdrop-blur-md shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 flex items-center justify-center">
              <MapPin size={18} />
            </div>
            <div className="text-left">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 font-bold">Visit nearby</p>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">Find walk-in help near you</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-white/60 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 backdrop-blur-md shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-300 flex items-center justify-center">
              <Heart size={18} />
            </div>
            <div className="text-left">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 font-bold">Share & support</p>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">Donate time or resources</p>
            </div>
          </div>
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 text-left max-w-5xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          {/* Stat Card 1 */}
          <div className="p-8 rounded-3xl glass-panel border border-white/20 dark:border-slate-700/50 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group bg-gradient-to-br from-white/40 to-white/10 dark:from-slate-800/40 dark:to-slate-900/10">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 bg-orange-100 dark:bg-orange-900/30 rounded-2xl flex items-center justify-center text-orange-600 dark:text-orange-400 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                <Users size={28} />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest mb-1">Population Served</p>
                <p className="text-3xl font-bold text-slate-900 dark:text-white">267,000+</p>
                <p className="text-xs text-slate-400 mt-1">Forsyth County</p>
              </div>
            </div>
          </div>
          
          {/* Stat Card 2 */}
          <div className="p-8 rounded-3xl glass-panel border border-white/20 dark:border-slate-700/50 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group bg-gradient-to-br from-white/40 to-white/10 dark:from-slate-800/40 dark:to-slate-900/10">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                <MapPin size={28} />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest mb-1">Local Partners</p>
                <p className="text-3xl font-bold text-slate-900 dark:text-white">150+</p>
                <p className="text-xs text-slate-400 mt-1">Non-profits & Gov</p>
              </div>
            </div>
          </div>

          {/* Stat Card 3 */}
          <div className="p-8 rounded-3xl glass-panel border border-white/20 dark:border-slate-700/50 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group bg-gradient-to-br from-white/40 to-white/10 dark:from-slate-800/40 dark:to-slate-900/10">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-900/30 rounded-2xl flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                <Heart size={28} />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest mb-1">Lives Impacted</p>
                <p className="text-3xl font-bold text-slate-900 dark:text-white">45,000+</p>
                <p className="text-xs text-slate-400 mt-1">Annually via Meals/Aid</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-slow text-slate-400 cursor-pointer hover:text-brand-500 transition-colors p-2" onClick={scrollToDirectory}>
        <ChevronDown size={32} />
      </div>
    </section>
  );
};
