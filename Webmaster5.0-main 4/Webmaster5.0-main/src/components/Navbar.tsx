import React, { useState, useEffect } from 'react';
import { Menu, X, HeartHandshake, Heart, Type } from 'lucide-react';
import { ThemeToggle } from './ui/ThemeToggle';
import { NavItem } from '../types';

const navItems: NavItem[] = [
  { label: 'Directory', href: '#directory' },
  { label: 'Spotlight', href: '#featured' },
  { label: 'Need Help?', href: '#wizard' },
  { label: 'Submit Resource', href: '#submit' },
];

interface NavbarProps {
  savedCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({ savedCount }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [fontSize, setFontSize] = useState<'normal' | 'lg' | 'xl'>('normal');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleFontSize = () => {
    const nextSize = fontSize === 'normal' ? 'lg' : fontSize === 'lg' ? 'xl' : 'normal';
    setFontSize(nextSize);
    
    // Remove all size classes first
    document.documentElement.classList.remove('text-lg', 'text-xl');
    
    // Add new size class if not normal
    if (nextSize !== 'normal') {
      document.documentElement.classList.add(`text-${nextSize}`);
    }
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 no-print ${
        isScrolled || mobileMenuOpen
          ? 'glass-panel border-b border-slate-200 dark:border-slate-800 shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
            <div className="bg-brand-500 p-1.5 rounded-lg text-white">
              <HeartHandshake size={24} />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">
              Cumming<span className="text-brand-600 dark:text-brand-400">Hub</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 transition-colors relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
            
            <div className="flex items-center gap-2 border-l border-slate-200 dark:border-slate-700 pl-6">
              {/* Saved Resources Badge */}
              <a href="#directory" className="relative p-2 text-slate-600 dark:text-slate-300 hover:text-brand-500 transition-colors" title="Saved Resources">
                <Heart size={20} className={savedCount > 0 ? "fill-brand-500 text-brand-500" : ""} />
                {savedCount > 0 && (
                  <span className="absolute top-0 right-0 -mt-1 -mr-1 bg-rose-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full shadow-sm animate-bounce-slow">
                    {savedCount}
                  </span>
                )}
              </a>

              {/* Accessibility Font Toggle */}
              <button 
                onClick={toggleFontSize}
                className="p-2 text-slate-600 dark:text-slate-300 hover:text-brand-500 transition-colors"
                title="Adjust Font Size"
                aria-label="Adjust font size"
              >
                <Type size={20} />
                <span className="sr-only">Toggle Font Size</span>
              </button>

              <ThemeToggle />
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
             <button 
                onClick={toggleFontSize}
                className="p-2 text-slate-600 dark:text-slate-300 hover:text-brand-500 transition-colors"
                aria-label="Adjust font size"
              >
                <Type size={20} />
                <span className="sr-only">Toggle font size</span>
              </button>
            <a href="#directory" className="relative p-2 text-slate-600 dark:text-slate-300">
              <Heart size={20} className={savedCount > 0 ? "fill-brand-500 text-brand-500" : ""} />
              {savedCount > 0 && (
                <span className="absolute top-0 right-0 -mt-1 -mr-1 bg-rose-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {savedCount}
                </span>
              )}
            </a>
            <ThemeToggle />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 focus:outline-none"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel border-t border-slate-200 dark:border-slate-800 absolute w-full shadow-xl">
          <div className="px-4 pt-2 pb-4 space-y-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-brand-50 dark:hover:bg-slate-800 hover:text-brand-600 dark:hover:text-brand-400"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};
