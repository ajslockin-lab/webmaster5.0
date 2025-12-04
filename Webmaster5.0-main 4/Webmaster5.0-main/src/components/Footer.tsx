import React, { useState } from 'react';
import { Code2, QrCode, X } from 'lucide-react';

export const Footer: React.FC = () => {
  const [showQr, setShowQr] = useState(false);
  const shareUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : 'https://cumming-community-hub.example';

  return (
    <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 py-12 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="bg-slate-900 dark:bg-white p-1.5 rounded-lg text-white dark:text-slate-900">
              <Code2 size={20} />
            </div>
            <span className="font-display font-bold text-lg text-slate-900 dark:text-white">
              Community Hub
            </span>
          </div>
          
          <div className="relative">
            <button 
              onClick={() => setShowQr(!showQr)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-brand-100 dark:hover:bg-brand-900/30 hover:text-brand-600 transition-colors"
            >
              <QrCode size={14} /> Share Hub
            </button>

            {showQr && (
              <div className="absolute bottom-full left-0 mb-4 bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 animate-fade-in-up z-50 w-48 text-center">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold uppercase text-slate-500">Scan to Share</span>
                  <button onClick={() => setShowQr(false)} className="text-slate-400 hover:text-slate-600"><X size={14} /></button>
                </div>
                {/* Simulated QR Code using a placeholder API or CSS pattern */}
                <div className="w-40 h-40 mx-auto bg-white p-2 rounded-lg border border-slate-100">
                  <img 
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(
                      shareUrl
                    )}`} 
                    alt="QR code linking to the Community Hub" 
                    className="w-full h-full"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
        
        <div className="text-sm text-slate-500 dark:text-slate-400 text-center md:text-right">
          <p>Community-built resources for Cumming & Forsyth County.</p>
          <p className="mt-1">Designed for neighbors, students, and local partners.</p>
        </div>
      </div>
    </footer>
  );
};
