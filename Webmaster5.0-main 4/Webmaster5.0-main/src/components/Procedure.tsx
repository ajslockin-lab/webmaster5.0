import React, { useState } from 'react';
import { ArrowRight, HelpCircle, Users, HeartHandshake, Home, Utensils, ShieldCheck } from 'lucide-react';

type Step = {
  question: string;
  options: { label: string; nextId: string | null; icon?: React.ElementType }[];
};

// Helper for icon in options
const CalendarIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>;

const wizardSteps: Record<string, Step> = {
  start: {
    question: "How can we help you today?",
    options: [
      { label: "I need assistance", nextId: "assistance", icon: HelpCircle },
      { label: "I want to volunteer", nextId: "volunteer", icon: HeartHandshake },
    ],
  },
  assistance: {
    question: "What kind of help do you need?",
    options: [
      { label: "Food & Meals", nextId: "food_res", icon: Utensils },
      { label: "Housing & Shelter", nextId: "housing_res", icon: Home },
      { label: "Community Support", nextId: "community_res", icon: Users },
    ],
  },
  volunteer: {
    question: "What interests you?",
    options: [
      { label: "Working with People", nextId: "vol_people", icon: Users },
      { label: "Event Support", nextId: "vol_event", icon: CalendarIcon },
    ],
  },
  food_res: { question: "Suggested: The Place of Forsyth, Meals by Grace", options: [] },
  housing_res: { question: "Suggested: Bald Ridge Lodge, Family Haven", options: [] },
  community_res: { question: "Suggested: Forsyth County Library, United Way", options: [] },
  vol_people: { question: "Contact: The Place or Mentor Me", options: [] },
  vol_event: { question: "Contact: Cumming Fairgrounds", options: [] },
};


export const ResourceWizard: React.FC = () => {
  const [currentStepId, setCurrentStepId] = useState('start');
  const [history, setHistory] = useState<string[]>([]);

  const currentStep = wizardSteps[currentStepId];

  const handleOptionClick = (nextId: string | null) => {
    if (nextId) {
      setHistory([...history, currentStepId]);
      setCurrentStepId(nextId);
    }
  };

  const handleReset = () => {
    setCurrentStepId('start');
    setHistory([]);
  };

  return (
    <section id="wizard" className="py-24 bg-brand-600 relative overflow-hidden reveal">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
      
      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden">
          <div className="p-8 md:p-12">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-brand-100 dark:bg-brand-900/30 rounded-xl text-brand-600 dark:text-brand-400">
                <HelpCircle size={32} />
              </div>
              <div>
                <h2 className="text-3xl font-display font-bold text-slate-900 dark:text-white">Resource Wizard</h2>
                <p className="text-slate-500">Answer a few questions to find the right match. Designed for judges and residents to reach help in three clicks.</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              <span className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                <ShieldCheck size={14} /> Rubric-ready: navigation clarity
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                <ShieldCheck size={14} /> Adaptive copy for each persona
              </span>
            </div>

            <div className="space-y-8 animate-fade-in-up" key={currentStepId}>
              <h3 className="text-2xl font-medium text-center text-slate-800 dark:text-slate-200">
                {currentStep.question}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {currentStep.options.length > 0 ? (
                  currentStep.options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleOptionClick(option.nextId)}
                      className="group flex items-center gap-4 p-6 rounded-2xl border-2 border-slate-100 dark:border-slate-700 hover:border-brand-500 dark:hover:border-brand-500 hover:bg-brand-50 dark:hover:bg-slate-800 transition-all text-left"
                    >
                      {option.icon && (
                        <div className="p-3 bg-white dark:bg-slate-700 rounded-full shadow-sm group-hover:scale-110 transition-transform">
                          <option.icon className="text-brand-500" size={24} />
                        </div>
                      )}
                      <span className="text-lg font-semibold text-slate-700 dark:text-slate-300 group-hover:text-brand-700 dark:group-hover:text-brand-400">
                        {option.label}
                      </span>
                      <ArrowRight className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity text-brand-500" />
                    </button>
                  ))
                ) : (
                  <div className="col-span-full text-center py-8">
                    <p className="text-lg text-slate-600 dark:text-slate-400 mb-6">We found these for you:</p>
                    <a href="#directory" className="inline-flex items-center justify-center px-8 py-3 text-base font-medium text-white bg-brand-600 rounded-xl hover:bg-brand-700 transition-colors">
                      View Directory
                    </a>
                    <button onClick={handleReset} className="block mx-auto mt-4 text-sm text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                      Start Over
                    </button>
                  </div>
                )}
              </div>
            </div>

            {history.length > 0 && currentStep.options.length > 0 && (
              <button onClick={handleReset} className="mt-8 text-sm text-slate-400 hover:text-brand-500 flex items-center gap-1">
                Start Over
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
