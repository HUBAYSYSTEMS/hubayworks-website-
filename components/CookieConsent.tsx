import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie } from 'lucide-react';

const CookieConsent: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const MotionDiv = motion.div as any;

  useEffect(() => {
    const consent = localStorage.getItem('hubay-cookie-consent');
    if (!consent) {
      // Small delay for better UX on first load
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('hubay-cookie-consent', 'true');
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <MotionDiv
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6"
        >
          <div className="max-w-4xl mx-auto bg-brand-surface/90 backdrop-blur-xl border border-white/10 rounded-2xl p-4 md:p-6 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-brand-accent/10 rounded-full shrink-0">
                <Cookie className="text-brand-accent" size={24} />
              </div>
              <p className="text-sm text-gray-300">
                Sütiket használunk, hogy a lehető legsimább élményt nyújthassuk a digitális játszóterünkön. 
                A folytatással elfogadod a sütik használatát.
              </p>
            </div>
            <div className="flex gap-3 w-full md:w-auto">
               <button
                onClick={handleAccept}
                className="flex-1 md:flex-none px-6 py-2.5 bg-gradient-to-r from-brand-accent to-brand-glow text-white font-medium rounded-lg hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-shadow duration-300 whitespace-nowrap"
              >
                Összes elfogadása
              </button>
            </div>
          </div>
        </MotionDiv>
      )}
    </AnimatePresence>
  );
};

export default CookieConsent;