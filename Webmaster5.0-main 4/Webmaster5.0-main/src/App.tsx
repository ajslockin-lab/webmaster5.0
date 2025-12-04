import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Directory } from './components/Topic';
import { FeaturedResources } from './components/Overview';
import { ResourceWizard } from './components/Procedure';
import { SubmitResource } from './components/Requirements';
import { CommunityStats } from './components/Evaluation';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  const [savedIds, setSavedIds] = useState<number[]>([]);

  useEffect(() => {
    // Load saved resources from local storage
    const saved = localStorage.getItem('savedResources');
    if (saved) {
      setSavedIds(JSON.parse(saved));
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const toggleSaved = (id: number) => {
    setSavedIds(prev => {
      const newIds = prev.includes(id) 
        ? prev.filter(i => i !== id) 
        : [...prev, id];
      localStorage.setItem('savedResources', JSON.stringify(newIds));
      return newIds;
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300 selection:bg-brand-500 selection:text-white">
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-3 focus:rounded-full focus:bg-white focus:text-slate-900 focus:shadow-2xl focus:outline-none border border-slate-200"
      >
        Skip to main content
      </a>
      <Navbar savedCount={savedIds.length} />
      <main id="main-content">
        <Hero />
        <FeaturedResources />
        <Directory savedIds={savedIds} toggleSaved={toggleSaved} />
        <ResourceWizard />
        <CommunityStats />
        <SubmitResource />
      </main>
      <Footer />
    </div>
  );
};

export default App;
