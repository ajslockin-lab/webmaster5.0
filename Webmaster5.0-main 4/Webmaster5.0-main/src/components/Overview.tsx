import React from 'react';
import { MapPin, Star, Calendar, ArrowRight, Sparkles } from 'lucide-react';

const featuredResources = [
  {
    id: 1,
    title: "The Place of Forsyth",
    category: "Emergency Assistance",
    description: "Serving Forsyth County for over 45 years with financial assistance, food, clothing, and workforce development programs.",
    image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&q=80&w=1000",
    location: "2550 The Place Cir",
    icon: Star,
    accent: "bg-orange-500",
    url: "https://www.theplaceofforsyth.org/"
  },
  {
    id: 2,
    title: "Cumming Fairgrounds",
    category: "Community Events",
    description: "The heart of entertainment in Cumming, hosting the annual Country Fair, rodeos, and large-scale community gatherings.",
    image: "https://images.unsplash.com/photo-1544270941-47df99819346?auto=format&fit=crop&q=80&w=1000",
    location: "235 Castleberry Rd",
    icon: Calendar,
    accent: "bg-blue-500",
    url: "https://www.cummingfair.net/"
  },
  {
    id: 3,
    title: "Forsyth County Library",
    category: "Education & Tech",
    description: "A vital hub for learning with four branches offering technology access, literacy programs, and community meeting spaces.",
    image: "https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&q=80&w=1000",
    location: "585 Dahlonega St",
    icon: Sparkles,
    accent: "bg-purple-500",
    url: "https://forsythpl.org/"
  }
];

export const FeaturedResources: React.FC = () => {
  return (
    <section id="featured" className="py-24 bg-white dark:bg-slate-950 relative reveal overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50 dark:bg-slate-900/50 -skew-x-12 transform translate-x-32 -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <span className="text-brand-600 dark:text-brand-400 font-bold tracking-wider uppercase text-sm flex items-center gap-2">
              <span className="w-8 h-[2px] bg-brand-500"></span>
              Community Spotlight
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mt-3 text-slate-900 dark:text-white">
              Featured <span className="italic text-slate-500 dark:text-slate-500">Pillars</span>
            </h2>
          </div>
          <a href="#directory" className="group flex items-center gap-2 px-6 py-3 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold hover:bg-brand-500 hover:text-white transition-all duration-300">
            View Full Directory
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {featuredResources.map((resource) => (
            <article 
              key={resource.id} 
              className="group relative rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 h-[500px] focus-within:ring-2 focus-within:ring-brand-400 focus-within:ring-offset-2 focus-within:ring-offset-slate-900/20"
            >
              {/* Image Background */}
              <div className="absolute inset-0">
                <img 
                  src={resource.image} 
                  alt={resource.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-90 group-hover:opacity-80 transition-opacity"></div>
              </div>

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div className={`${resource.accent} w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-lg transform group-hover:rotate-12 transition-transform`}>
                    <resource.icon size={24} />
                  </div>
                  <div className="bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                    <span className="text-white text-xs font-bold tracking-wide uppercase">{resource.category}</span>
                  </div>
                </div>

                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-3xl font-display font-bold text-white mb-3 leading-tight">{resource.title}</h3>
                  <div className="flex items-center gap-2 text-slate-300 mb-4 text-sm">
                    <MapPin size={16} />
                    {resource.location}
                  </div>
                  <p className="text-slate-200 mb-6 line-clamp-3 group-hover:line-clamp-none transition-all">
                    {resource.description}
                  </p>
                  <a 
                    href={resource.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white font-semibold border border-white/20 hover:border-white/40 hover:bg-white/20 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    aria-label={`Visit ${resource.title} website to learn more`}
                  >
                    Visit site
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
