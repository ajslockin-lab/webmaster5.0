import React, { useState, useMemo, useEffect } from 'react';
import { Search, Filter, MapPin, Phone, Globe, Tag, ExternalLink, Clock, CheckCircle2, X, Mail, Heart, Printer, Share2, Download, Map as MapIcon } from 'lucide-react';
import { Resource, Category } from '../types';

// Expanded Real Data for Cumming/Forsyth
const resources: Resource[] = [
  { 
    id: 1, 
    name: "The Place of Forsyth", 
    category: "Food", 
    description: "A comprehensive resource providing emergency food, clothing, and financial assistance for housing/utilities. Also offers workforce development.", 
    address: "2550 The Place Cir, Cumming, GA", 
    phone: "770-887-1098", 
    website: "theplaceofforsyth.org", 
    tags: ["Pantry", "Financial Aid", "Thrift Store"], 
    featured: true,
    hours: "Mon-Fri: 9:00 AM - 4:00 PM",
    email: "assistance@theplaceofforsyth.org",
    lat: 34.2176,
    lng: -84.1430
  },
  { 
    id: 2, 
    name: "Good Shepherd Clinic", 
    category: "Health", 
    description: "Providing free medical and dental care to low-income, uninsured residents of Forsyth County. Dedicated to compassionate care.", 
    address: "2400 Dahlonega St, Cumming, GA", 
    phone: "770-889-9555", 
    website: "goodshepherdclinic.org", 
    tags: ["Free", "Medical", "Dental"],
    hours: "Mon-Thu: 8:30 AM - 4:00 PM",
    email: "info@goodshepherdclinic.org",
    lat: 34.2186,
    lng: -84.1430
  },
  { 
    id: 3, 
    name: "Family Promise of Forsyth", 
    category: "Housing", 
    description: "Serves families experiencing homelessness. 90-day shelter program with case management to help families achieve sustainable independence.", 
    address: "1000 Market Pl Blvd, Cumming, GA", 
    phone: "678-476-4657", 
    website: "familypromiseforsyth.org", 
    tags: ["Shelter", "Families", "Case Management"],
    hours: "Office: Mon-Fri 9:00 AM - 5:00 PM",
    email: "director@familypromiseforsyth.org",
    lat: 34.1950,
    lng: -84.1310
  },
  { 
    id: 4, 
    name: "Literacy Forsyth", 
    category: "Education", 
    description: "Community-based non-profit providing GED preparation, ESL classes, and adult literacy tutoring.", 
    address: "1120 Dahlonega Hwy, Cumming, GA", 
    phone: "770-887-1550", 
    website: "literacyforsyth.org", 
    tags: ["GED", "ESL", "Tutoring"],
    hours: "Mon-Thu: 10:00 AM - 2:00 PM",
    email: "admin@literacyforsyth.org",
    lat: 34.2210,
    lng: -84.1500
  },
  { 
    id: 5, 
    name: "Bald Ridge Lodge", 
    category: "Housing", 
    description: "Stabilization and counseling for boys (ages 12-21) in need of a safe environment. Focuses on family reunification and life skills.", 
    address: "5505 Matt Hwy, Cumming, GA", 
    phone: "770-887-1330", 
    website: "baldridgelodge.org", 
    tags: ["Youth", "Shelter", "Counseling"],
    hours: "24/7 Operations",
    email: "info@baldridgelodge.org",
    lat: 34.2500,
    lng: -84.2000
  },
  { 
    id: 6, 
    name: "Jesse's House", 
    category: "Housing", 
    description: "Emergency shelter and safe haven for adolescent girls in North Georgia facing difficult life circumstances.", 
    address: "P.O. Box 1473, Cumming, GA", 
    phone: "678-947-6352", 
    website: "jesseshouse.org", 
    tags: ["Youth", "Shelter", "Women Only"],
    hours: "24/7 Operations",
    email: "info@jesseshouse.org",
    lat: 34.2100,
    lng: -84.1400
  },
  { 
    id: 7, 
    name: "Northside Hospital Forsyth", 
    category: "Health", 
    description: "Full-service hospital with 24/7 Emergency Department, Women's Center, and advanced surgical capabilities.", 
    address: "1200 Northside Forsyth Dr, Cumming, GA", 
    phone: "770-844-3200", 
    website: "northside.com", 
    tags: ["Emergency", "Hospital", "Surgery"],
    hours: "24/7 Emergency Dept",
    email: "contact@northside.com",
    lat: 34.1910,
    lng: -84.1620
  },
  { 
    id: 8, 
    name: "Sawnee Mountain Preserve", 
    category: "Events", 
    description: "963-acre preserve featuring hiking trails, Indian Seats observation deck, and an interactive visitor center.", 
    address: "4075 Spot Rd, Cumming, GA", 
    phone: "770-781-2217", 
    website: "sawneemountain.org", 
    tags: ["Outdoors", "Hiking", "Nature"],
    hours: "Daily: 6:00 AM - 9:30 PM",
    email: "parks@forsythco.com",
    lat: 34.2550,
    lng: -84.1550
  },
  { 
    id: 9, 
    name: "Meals on Wheels Forsyth", 
    category: "Food", 
    description: "Delivering hot, nutritious meals to homebound seniors. Also provides friendly wellness checks.", 
    address: "2115 Chloe Rd, Cumming, GA", 
    phone: "770-781-2178", 
    website: "forsythco.com", 
    tags: ["Delivery", "Seniors", "Nutrition"],
    hours: "Mon-Fri: 8:00 AM - 2:00 PM",
    email: "seniorservices@forsythco.com",
    lat: 34.2220,
    lng: -84.1220
  },
  {
    id: 10,
    name: "No Longer Bound",
    category: "Health",
    description: "Faith-based residential addiction regeneration program for men, offering vocational training and counseling.",
    address: "2725 Pine Grove Rd, Cumming, GA",
    phone: "770-886-7873",
    website: "nolongerbound.com",
    tags: ["Rehab", "Men Only", "Vocational"],
    hours: "Office: Mon-Fri 9:00 AM - 5:00 PM",
    email: "intake@nolongerbound.com",
    lat: 34.2320,
    lng: -84.1020
  },
  {
    id: 11,
    name: "Forsyth County Senior Services",
    category: "Events",
    description: "Provides activities, fitness classes, art programs, and congregate meals for active adults at Sexton Hall and Charles Place.",
    address: "2115 Chloe Rd, Cumming, GA",
    phone: "770-781-2178",
    website: "forsythco.com",
    tags: ["Seniors", "Activity Center"],
    hours: "Mon-Fri: 8:00 AM - 4:30 PM",
    email: "seniorservices@forsythco.com",
    lat: 34.2220,
    lng: -84.1220
  },
  {
    id: 12,
    name: "Mentor Me North Georgia",
    category: "Education",
    description: "Connecting young people with positive adult role models to help them succeed in school and life.",
    address: "212 Canton Rd, Cumming, GA",
    phone: "678-341-8028",
    website: "mentormenorthga.org",
    tags: ["Youth", "Mentorship"],
    hours: "Mon-Fri: 9:00 AM - 5:00 PM",
    email: "info@mentormenorthga.org",
    lat: 34.2090,
    lng: -84.1420
  },
  {
    id: 13,
    name: "Cumming Fairgrounds",
    category: "Events",
    description: "Hosting the Cumming Country Fair, rodeos, antique car shows, and the Taste of Forsyth.",
    address: "235 Castleberry Rd, Cumming, GA",
    phone: "770-781-3491",
    website: "cummingfair.net",
    tags: ["Fair", "Entertainment", "Family"],
    hours: "Varies by Event",
    email: "fairgrounds@cityofcumming.net",
    lat: 34.2060,
    lng: -84.1460
  },
  {
    id: 14,
    name: "Forsyth County Legal Defense Fund",
    category: "Legal",
    description: "Providing legal representation and advocacy for indigent defendants in the county.",
    address: "101 E Courthouse Sq, Cumming, GA",
    phone: "678-965-7129",
    website: "forsythco.com",
    tags: ["Legal Aid", "Defense"],
    hours: "Mon-Fri: 8:30 AM - 5:00 PM",
    email: "legal@forsythco.com",
    lat: 34.2070,
    lng: -84.1400
  },
  {
    id: 15,
    name: "Abba House",
    category: "Health",
    description: "Residential ministry for women with mental health and addiction issues.",
    address: "6800 Dahlonega Hwy, Cumming, GA",
    phone: "678-208-2000",
    website: "abbahouse.com",
    tags: ["Rehab", "Women Only", "Faith-based"],
    hours: "24/7 Operations",
    email: "help@abbahouse.com",
    lat: 34.2800,
    lng: -84.1500
  }
];

const categories: Category[] = ['All', 'Food', 'Health', 'Housing', 'Education', 'Legal', 'Events'];

interface DirectoryProps {
  savedIds: number[];
  toggleSaved: (id: number) => void;
}

export const Directory: React.FC<DirectoryProps> = ({ savedIds, toggleSaved }) => {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedResource, setSelectedResource] = useState<Resource | null>(null);
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading for "real app" feel
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const filteredResources = useMemo(() => {
    return resources.filter(r => {
      const matchesCategory = activeCategory === 'All' || r.category === activeCategory;
      const matchesSearch = r.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            r.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            r.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesSaved = showSavedOnly ? savedIds.includes(r.id) : true;
      
      return matchesCategory && matchesSearch && matchesSaved;
    });
  }, [activeCategory, searchQuery, showSavedOnly, savedIds]);

  useEffect(() => {
    // Observe new elements when filtering changes
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    const elements = document.querySelectorAll('.resource-card');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, [filteredResources, isLoading]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedResource) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [selectedResource]);

  const handleShare = (resource: Resource) => {
    const text = `${resource.name} - ${resource.address}. Contact: ${resource.phone}`;
    if (navigator.share) {
      navigator.share({
        title: resource.name,
        text: text,
        url: window.location.href
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(text);
      setCopiedId(resource.id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const handlePrint = () => {
    setShowSavedOnly(true);
    setTimeout(() => {
      window.print();
    }, 500);
  };

  const handleExport = () => {
    const savedResources = resources.filter(r => savedIds.includes(r.id));
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(savedResources, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "my-community-resources.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  return (
    <section id="directory" className="py-24 bg-slate-50 dark:bg-slate-900 min-h-screen relative transition-colors duration-300">
       {/* Subtle Grid Background */}
       <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] no-print"></div>
       
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-16 no-print">
          <span className="text-brand-600 dark:text-brand-400 font-bold tracking-wider uppercase text-sm mb-2 block animate-fade-in-up">Resource Directory</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-slate-900 dark:text-white animate-fade-in-up" style={{animationDelay: '0.1s'}}>
            Find What You Need
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            Browse over {resources.length} local services verified for the Cumming & Forsyth County area. 
          </p>
        </div>

        {/* Print Header */}
        <div className="hidden print-only mb-8">
          <h1 className="text-3xl font-bold mb-2">Cumming Community Hub - Saved Resources</h1>
          <p className="text-sm text-slate-500">Generated on {new Date().toLocaleDateString()}</p>
        </div>

        {/* Controls Container */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-6 md:p-8 mb-12 border border-slate-200 dark:border-slate-700 reveal no-print">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Search Bar */}
              <div className="flex-1 relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="text-slate-400 group-focus-within:text-brand-500 transition-colors" size={22} />
                </div>
                <input
                  type="text"
                  placeholder="Search by name, service, or tag..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="block w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-600 rounded-2xl focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all text-lg placeholder:text-slate-400"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => setShowSavedOnly(!showSavedOnly)}
                  className={`px-5 py-4 rounded-2xl font-semibold transition-all flex items-center gap-2 flex-grow lg:flex-grow-0 justify-center transform active:scale-95 ${
                    showSavedOnly 
                      ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/30' 
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                  }`}
                >
                  <Heart size={20} className={showSavedOnly ? 'fill-current' : ''} />
                  <span className="whitespace-nowrap">Saved ({savedIds.length})</span>
                </button>

                {savedIds.length > 0 && (
                  <>
                    <button
                      onClick={handlePrint}
                      className="px-5 py-4 rounded-2xl font-semibold bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-brand-600 dark:hover:bg-brand-400 hover:text-white transition-all shadow-lg flex items-center gap-2 flex-grow lg:flex-grow-0 justify-center transform active:scale-95"
                      title="Print Saved Resources"
                    >
                      <Printer size={20} />
                      <span className="whitespace-nowrap">Print</span>
                    </button>
                    <button
                      onClick={handleExport}
                      className="px-5 py-4 rounded-2xl font-semibold bg-brand-600 text-white hover:bg-brand-700 transition-all shadow-lg flex items-center gap-2 flex-grow lg:flex-grow-0 justify-center transform active:scale-95"
                      title="Download Saved Resources"
                    >
                      <Download size={20} />
                      <span className="whitespace-nowrap">Export</span>
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Category Tabs */}
            <div className="overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
              <div className="flex gap-2 min-w-max">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${
                      activeCategory === cat
                        ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-lg scale-105 ring-2 ring-offset-2 ring-slate-900 dark:ring-white ring-offset-slate-50 dark:ring-offset-slate-800'
                        : 'bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {cat}
                    {activeCategory === cat && <CheckCircle2 size={14} />}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-slate-600 dark:text-slate-300 mb-8 reveal">
          <div className="flex items-center gap-2">
            <span className="text-base font-semibold text-slate-900 dark:text-white">{filteredResources.length}</span>
            <span>resources match</span>
            <span className="text-slate-400">({resources.length} total)</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {activeCategory !== 'All' && (
              <span className="px-3 py-1 rounded-full bg-slate-900 text-white text-xs font-semibold dark:bg-white dark:text-slate-900">
                Category: {activeCategory}
              </span>
            )}
            {searchQuery && (
              <span className="px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-semibold border border-brand-100 dark:bg-brand-900/30 dark:text-brand-200 dark:border-brand-800">
                "{searchQuery}"
              </span>
            )}
            {showSavedOnly && (
              <span className="px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-semibold border border-rose-100 dark:bg-rose-900/30 dark:text-rose-200 dark:border-rose-800">
                Saved list
              </span>
            )}
            {!searchQuery && activeCategory === 'All' && !showSavedOnly && (
              <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold border border-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700">
                Tip: use search or filters to narrow results
              </span>
            )}
          </div>
        </div>

        {/* Results Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {[1,2,3,4,5,6].map(i => (
               <div key={i} className="bg-white dark:bg-slate-800 rounded-2xl p-6 h-[300px] animate-pulse border border-slate-200 dark:border-slate-700">
                 <div className="flex justify-between mb-4">
                   <div className="w-24 h-6 bg-slate-200 dark:bg-slate-700 rounded-lg"></div>
                   <div className="w-8 h-8 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
                 </div>
                 <div className="w-3/4 h-8 bg-slate-200 dark:bg-slate-700 rounded-lg mb-4"></div>
                 <div className="w-full h-4 bg-slate-200 dark:bg-slate-700 rounded mb-2"></div>
                 <div className="w-full h-4 bg-slate-200 dark:bg-slate-700 rounded mb-2"></div>
                 <div className="w-2/3 h-4 bg-slate-200 dark:bg-slate-700 rounded mb-6"></div>
                 <div className="flex gap-3 mt-auto pt-4 border-t border-slate-100 dark:border-slate-700">
                   <div className="w-8 h-8 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
                   <div className="w-1/2 h-4 bg-slate-200 dark:bg-slate-700 rounded mt-2"></div>
                 </div>
               </div>
             ))}
          </div>
        ) : filteredResources.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResources.map((resource, index) => (
              <div 
                key={resource.id} 
                onClick={() => setSelectedResource(resource)}
                className="bg-white dark:bg-slate-800 rounded-2xl p-1 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-2xl hover:shadow-brand-500/20 transition-all duration-500 ease-out group flex flex-col reveal resource-card h-full cursor-pointer hover:-translate-y-2 break-inside-avoid hover:border-brand-200 dark:hover:border-brand-800"
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 h-full flex flex-col relative overflow-hidden">
                  
                  {/* Action Buttons */}
                  <div className="absolute top-4 right-4 z-10 flex gap-2 no-print">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSaved(resource.id);
                      }}
                      className={`p-2 rounded-full transition-all duration-300 shadow-sm transform hover:scale-110 active:scale-90 ${
                        savedIds.includes(resource.id)
                          ? 'bg-rose-500 text-white'
                          : 'bg-white dark:bg-slate-700 text-slate-400 hover:text-rose-500 hover:bg-rose-50'
                      }`}
                      title={savedIds.includes(resource.id) ? "Remove from saved" : "Save to list"}
                    >
                      <Heart size={18} className={`transition-all duration-300 ${savedIds.includes(resource.id) ? 'fill-current scale-100' : 'scale-90'}`} />
                    </button>
                  </div>

                  {/* Featured Ribbon */}
                  {resource.featured && (
                    <div className="absolute -right-12 top-6 bg-yellow-400 text-yellow-900 text-xs font-bold px-12 py-1 rotate-45 shadow-sm no-print z-0">
                      POPULAR
                    </div>
                  )}

                  {/* Header */}
                  <div className="flex justify-between items-start mb-4 relative z-0">
                    <span className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider shadow-sm border ${
                      resource.category === 'Food' ? 'bg-orange-50 text-orange-700 border-orange-100 dark:bg-orange-900/20 dark:text-orange-300 dark:border-orange-900/30' :
                      resource.category === 'Health' ? 'bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-300 dark:border-emerald-900/30' :
                      resource.category === 'Housing' ? 'bg-purple-50 text-purple-700 border-purple-100 dark:bg-purple-900/20 dark:text-purple-300 dark:border-purple-900/30' :
                      resource.category === 'Education' ? 'bg-blue-50 text-blue-700 border-blue-100 dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-900/30' :
                      'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-700 dark:text-slate-300 dark:border-slate-600'
                    }`}>
                      {resource.category}
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors duration-300">
                    {resource.name}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 flex-grow leading-relaxed line-clamp-3">
                    {resource.description}
                  </p>

                  {/* Details Preview */}
                  <div className="space-y-3 text-sm text-slate-500 dark:text-slate-400 mb-6">
                    <div className="flex items-start gap-3 group/item">
                      <MapPin size={18} className="flex-shrink-0 text-brand-500 mt-0.5 transition-transform group-hover/item:scale-110" />
                      <span className="group-hover/item:text-slate-800 dark:group-hover/item:text-slate-200 transition-colors line-clamp-1">{resource.address}</span>
                    </div>
                    <div className="flex items-center gap-3 group/item">
                      <Phone size={18} className="flex-shrink-0 text-brand-500 transition-transform group-hover/item:scale-110" />
                      <span className="group-hover/item:text-slate-800 dark:group-hover/item:text-slate-200 transition-colors">{resource.phone}</span>
                    </div>
                  </div>
                  
                  {/* Tags & Action */}
                  <div className="pt-5 border-t border-slate-200 dark:border-slate-700/50 mt-auto no-print">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {resource.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="text-[10px] font-medium px-2 py-1 bg-white dark:bg-slate-900 rounded border border-slate-100 dark:border-slate-700 text-slate-500 dark:text-slate-400">
                          #{tag}
                        </span>
                      ))}
                      {resource.tags.length > 3 && (
                         <span className="text-[10px] font-medium px-2 py-1 text-slate-400">+{resource.tags.length - 3}</span>
                      )}
                    </div>
                    <button 
                      className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold text-sm hover:bg-brand-600 dark:hover:bg-brand-400 transition-all duration-300 shadow-lg hover:shadow-brand-500/20 group-hover:translate-y-[-2px]"
                    >
                      <Globe size={16} /> View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-32 bg-white dark:bg-slate-800 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 animate-fade-in-up no-print">
            <div className="w-20 h-20 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center mb-4">
              <Filter className="h-10 w-10 text-slate-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No matches found</h3>
            <p className="text-slate-500 dark:text-slate-400 max-w-sm text-center mb-6">
              {showSavedOnly 
                ? "You haven't saved any resources yet. Click the heart icon on a card to save it."
                : `We couldn't find any resources matching "${searchQuery}" in the ${activeCategory} category.`
              }
            </p>
            <button 
              onClick={() => {setActiveCategory('All'); setSearchQuery(''); setShowSavedOnly(false);}}
              className="px-6 py-2 bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300 rounded-full font-medium hover:bg-brand-200 dark:hover:bg-brand-800 transition-colors"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>

      {/* Expanded Resource Modal */}
      {selectedResource && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 no-print"
          onClick={() => setSelectedResource(null)}
        >
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md animate-fade-in"></div>
          
          <div 
            className="bg-white dark:bg-slate-900 w-full max-w-3xl rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700 relative overflow-hidden flex flex-col max-h-[90vh] animate-modal-enter"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header with Visual Map Pattern */}
            <div className="relative h-40 bg-slate-800 overflow-hidden shrink-0">
              {/* Simulated Map Background */}
               <div className="absolute inset-0 opacity-40" style={{ 
                 backgroundImage: 'url("https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1200")',
                 backgroundSize: 'cover',
                 backgroundPosition: 'center'
               }}></div>
               <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-80"></div>

              <button 
                onClick={() => setSelectedResource(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/20 text-white flex items-center justify-center hover:bg-black/40 transition-colors backdrop-blur-sm z-20 hover:rotate-90 duration-300"
              >
                <X size={24} />
              </button>
              
              <div className="absolute bottom-6 left-8 right-8 flex justify-between items-end z-10">
                <div className="flex gap-4 items-end">
                   <div className={`w-20 h-20 rounded-2xl flex items-center justify-center text-white shadow-lg border-4 border-white dark:border-slate-900 transform translate-y-10 ${
                    selectedResource.category === 'Food' ? 'bg-orange-500' :
                    selectedResource.category === 'Health' ? 'bg-emerald-500' :
                    selectedResource.category === 'Housing' ? 'bg-purple-500' :
                    selectedResource.category === 'Education' ? 'bg-blue-500' :
                    'bg-slate-600'
                  }`}>
                    {selectedResource.category === 'Food' ? <CheckCircle2 size={36} /> :
                     selectedResource.category === 'Health' ? <CheckCircle2 size={36} /> :
                     <Tag size={36} />
                    }
                  </div>
                  <div className="mb-1 text-white">
                     <h2 className="text-3xl font-display font-bold text-white drop-shadow-md animate-fade-in-up" style={{animationDelay: '0.1s'}}>
                      {selectedResource.name}
                    </h2>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Content */}
            <div className="pt-14 px-8 pb-8 overflow-y-auto">
              <div className="flex justify-between items-start mb-6">
                 <div className="flex flex-wrap gap-2 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
                   <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold uppercase tracking-wider">
                     {selectedResource.category}
                   </span>
                   {selectedResource.featured && (
                     <span className="px-3 py-1 rounded-full bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 text-xs font-bold uppercase tracking-wider">
                       Featured Resource
                     </span>
                   )}
                </div>

                <div className="flex gap-2 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
                  <button
                    onClick={() => toggleSaved(selectedResource.id)}
                    className={`px-4 py-2 rounded-full transition-all flex items-center gap-2 font-medium text-sm transform hover:scale-105 active:scale-95 ${
                      savedIds.includes(selectedResource.id)
                        ? 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                    }`}
                  >
                    <Heart size={18} className={savedIds.includes(selectedResource.id) ? 'fill-current' : ''} />
                    {savedIds.includes(selectedResource.id) ? 'Saved' : 'Save'}
                  </button>
                  <button
                    onClick={() => handleShare(selectedResource)}
                    className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-brand-50 hover:text-brand-600 transition-all relative transform hover:scale-105 active:scale-95"
                    title="Share or Copy Info"
                  >
                    {copiedId === selectedResource.id ? <CheckCircle2 size={20} className="text-green-500" /> : <Share2 size={20} />}
                  </button>
                </div>
              </div>

              <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed mb-8 border-l-4 border-brand-500 pl-4 animate-fade-in-up" style={{animationDelay: '0.3s'}}>
                {selectedResource.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
                <div className="space-y-6">
                   <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider border-b border-slate-200 dark:border-slate-700 pb-2">Location & Contact</h4>
                   
                   <div className="flex items-start gap-4">
                     <div className="w-12 h-12 rounded-2xl bg-brand-50 dark:bg-brand-900/20 flex items-center justify-center text-brand-600 dark:text-brand-400 shrink-0 shadow-sm">
                       <MapPin size={24} />
                     </div>
                     <div className="w-full">
                       <p className="font-bold text-slate-900 dark:text-white text-lg">Address</p>
                       <p className="text-slate-600 dark:text-slate-400 mb-2">{selectedResource.address}</p>
                       <a 
                        href={`https://www.openstreetmap.org/search?query=${encodeURIComponent(selectedResource.address)}`} 
                        target="_blank" 
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-brand-600 dark:text-brand-400 text-sm font-bold hover:underline mb-3"
                       >
                         <MapIcon size={14} /> Get Directions
                       </a>

                       {selectedResource.lat && selectedResource.lng && (
                        <div className="mt-2 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 h-48 w-full relative z-0 shadow-inner transform transition-transform hover:scale-[1.02]">
                           <iframe
                             title="Resource Location"
                             width="100%"
                             height="100%"
                             frameBorder="0"
                             scrolling="no"
                             marginHeight={0}
                             marginWidth={0}
                             src={`https://www.openstreetmap.org/export/embed.html?bbox=${selectedResource.lng - 0.01}%2C${selectedResource.lat - 0.01}%2C${selectedResource.lng + 0.01}%2C${selectedResource.lat + 0.01}&layer=mapnik&marker=${selectedResource.lat}%2C${selectedResource.lng}`}
                             style={{ border: 0 }}
                           ></iframe>
                           <div className="absolute bottom-1 right-1 text-[10px] bg-white/80 px-1 rounded pointer-events-none text-slate-600">OpenStreetMap</div>
                        </div>
                       )}
                     </div>
                   </div>

                   <div className="flex items-center gap-4">
                     <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0 shadow-sm">
                       <Phone size={24} />
                     </div>
                     <div>
                       <p className="font-bold text-slate-900 dark:text-white text-lg">Phone</p>
                       <a href={`tel:${selectedResource.phone}`} className="text-slate-600 dark:text-slate-400 hover:text-brand-500 transition-colors">{selectedResource.phone}</a>
                     </div>
                   </div>

                   {selectedResource.email && (
                     <div className="flex items-center gap-4">
                       <div className="w-12 h-12 rounded-2xl bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center text-purple-600 dark:text-purple-400 shrink-0 shadow-sm">
                         <Mail size={24} />
                       </div>
                       <div>
                         <p className="font-bold text-slate-900 dark:text-white text-lg">Email</p>
                         <a href={`mailto:${selectedResource.email}`} className="text-slate-600 dark:text-slate-400 hover:text-brand-500 transition-colors truncate max-w-[200px] block">{selectedResource.email}</a>
                       </div>
                     </div>
                   )}
                </div>

                <div className="space-y-6">
                   <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider border-b border-slate-200 dark:border-slate-700 pb-2">Details</h4>
                   
                   {selectedResource.hours && (
                     <div className="flex items-start gap-4">
                       <div className="w-12 h-12 rounded-2xl bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center text-orange-600 dark:text-orange-400 shrink-0 shadow-sm">
                         <Clock size={24} />
                       </div>
                       <div>
                         <p className="font-bold text-slate-900 dark:text-white text-lg">Operating Hours</p>
                         <p className="text-slate-600 dark:text-slate-400">{selectedResource.hours}</p>
                       </div>
                     </div>
                   )}

                   <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0 shadow-sm">
                        <CheckCircle2 size={24} />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white text-lg">Status</p>
                        <p className="text-slate-600 dark:text-slate-400">Verified Non-Profit / Gov</p>
                      </div>
                   </div>
                </div>
              </div>

              <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-6 animate-fade-in-up" style={{animationDelay: '0.5s'}}>
                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Related Tags</h4>
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedResource.tags.map(tag => (
                    <span key={tag} className="px-3 py-1.5 bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg text-sm font-medium border border-slate-200 dark:border-slate-600 shadow-sm hover:border-brand-400 transition-colors cursor-default">
                      #{tag}
                    </span>
                  ))}
                </div>

                <a 
                  href={`https://${selectedResource.website}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-4 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold shadow-lg hover:shadow-brand-500/25 transition-all flex items-center justify-center gap-2 group transform hover:scale-[1.02] active:scale-95"
                >
                  Visit Official Website <ExternalLink size={18} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
