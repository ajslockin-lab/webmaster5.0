import React, { useState } from 'react';
import { Calculator } from 'lucide-react';

export const CommunityStats: React.FC = () => {
  const [donationAmount, setDonationAmount] = useState(50);

  const mealsProvided = donationAmount * 4; // Assume $1 = 4 meals
  const hoursShelter = Math.floor(donationAmount / 10); // Assume $10 = 1 hour shelter support

  return (
    <section className="py-24 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 reveal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Stats Text */}
          <div>
            <span className="text-brand-600 dark:text-brand-400 font-bold tracking-wider uppercase text-sm">Our Impact</span>
            <h2 className="text-4xl font-display font-bold mt-2 mb-6 text-slate-900 dark:text-white">
              Small Acts, <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-purple-500">Massive Change.</span>
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
              Cumming supports its own. Last year, our local non-profits served over 15,000 families. Use the calculator to see how your potential contribution translates into real-world aid for Forsyth County residents.
            </p>

            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-4xl font-bold text-slate-900 dark:text-white">25+</p>
                <p className="text-sm text-slate-500">Active Organizations</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-slate-900 dark:text-white">100%</p>
                <p className="text-sm text-slate-500">Local Impact</p>
              </div>
            </div>
          </div>

          {/* Interactive Calculator */}
          <div className="bg-slate-50 dark:bg-slate-800 p-8 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-lg relative">
            <div className="absolute -top-6 -right-6 w-16 h-16 bg-brand-500 rounded-2xl flex items-center justify-center text-white shadow-lg rotate-12">
              <Calculator size={32} />
            </div>
            
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Impact Calculator</h3>
            
            <div className="mb-8">
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-4">
                If you donate: <span className="text-2xl font-bold text-brand-600 dark:text-brand-400">${donationAmount}</span>
              </label>
              <input 
                type="range" 
                min="10" 
                max="500" 
                step="10" 
                value={donationAmount} 
                onChange={(e) => setDonationAmount(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-brand-500"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-2">
                <span>$10</span>
                <span>$500</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-700 flex justify-between items-center">
                <span className="text-slate-600 dark:text-slate-400">Meals Provided</span>
                <span className="text-2xl font-bold text-orange-500">{mealsProvided}</span>
              </div>
              <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-700 flex justify-between items-center">
                <span className="text-slate-600 dark:text-slate-400">Hours of Support</span>
                <span className="text-2xl font-bold text-blue-500">{hoursShelter}</span>
              </div>
            </div>
            
            <p className="text-xs text-slate-400 mt-6 text-center italic">
              *Estimates based on average local non-profit efficiency.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};