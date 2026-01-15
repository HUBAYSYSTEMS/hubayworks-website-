import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Code, Layers, Smartphone } from 'lucide-react';
import PageTransition from '../../components/PageTransition';

const TechBadge = ({ label, description }: { label: string, description: string }) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = () => {
    timerRef.current = setTimeout(() => {
      setShowTooltip(true);
    }, 2000);
  };

  const handleMouseLeave = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    setShowTooltip(false);
  };

  return (
    <div 
      className="relative z-20"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <span className="cursor-help px-4 py-2 bg-white/5 rounded-full text-brand-glow font-mono text-sm border border-white/10 transition-all duration-300 hover:bg-brand-accent/20 hover:border-brand-accent/50 hover:shadow-[0_0_15px_rgba(13,148,136,0.3)] hover:text-white block">
        {label}
      </span>
      
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 5, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-48 p-3 bg-brand-surface/95 backdrop-blur-xl border border-brand-accent/30 rounded-xl shadow-2xl z-50 text-xs text-gray-300 text-center"
          >
            {description}
            {/* Arrow */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-brand-accent/30" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const WebDevelopment: React.FC = () => {
  const MotionDiv = motion.div as any;

  const features = [
    { title: 'Modern Frameworkök', desc: 'React, Next.js és Vue.js használata a villámgyors működésért.' },
    { title: 'Reszponzív Design', desc: 'Minden eszközön – mobil, tablet, desktop – tökéletes megjelenés.' },
    { title: 'SEO Optimalizálás', desc: 'Keresőbarát struktúra és teljesítmény a jobb helyezésekért.' },
    { title: 'Skálázható Backend', desc: 'Node.js és Python alapú szerveroldali megoldások.' }
  ];

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <Link to="/services" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
          <ArrowLeft className="mr-2" size={20} /> Vissza a szolgáltatásokhoz
        </Link>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <MotionDiv 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="order-2 lg:order-1"
          >
            <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
              Webalkalmazás <br/><span className="text-brand-accent">Fejlesztés</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed mb-8">
              Nem csak weboldalakat készítünk, hanem komplex digitális élményeket. A Hubay Works-nél a kód minősége és a felhasználói élmény kéz a kézben jár. Legyen szó egy dinamikus landing page-ről vagy egy összetett vállalatirányítási rendszerről, a legmodernebb technológiákkal dolgozunk.
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
              <TechBadge label="React" description="A legnépszerűbb JavaScript könyvtár modern UI komponensek építéséhez." />
              <TechBadge label="TypeScript" description="Szigorúan típusos JavaScript a biztonságosabb kódért." />
              <TechBadge label="Node.js" description="Skálázható szerveroldali JavaScript környezet." />
              <TechBadge label="Tailwind" description="Utility-first CSS keretrendszer a gyors designhoz." />
            </div>
            <Link 
              to="/contact"
              className="inline-block px-8 py-4 bg-brand-accent hover:bg-brand-accent/80 text-white font-bold rounded-lg transition-colors shadow-lg shadow-brand-accent/20"
            >
              Kérj ajánlatot
            </Link>
          </MotionDiv>
          
          <MotionDiv 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="order-1 lg:order-2 flex justify-center"
          >
            <div className="relative w-full max-w-md aspect-square bg-gradient-to-br from-brand-accent/20 to-brand-glow/20 rounded-full flex items-center justify-center animate-pulse">
                <Code size={120} className="text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]" />
                <div className="absolute inset-0 border border-white/10 rounded-full animate-[spin_10s_linear_infinite]" />
            </div>
          </MotionDiv>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, idx) => (
                <div key={idx} className="bg-brand-surface/30 p-8 rounded-2xl border border-white/5 hover:border-brand-accent/50 transition-colors">
                    <div className="flex items-start gap-4">
                        <div className="p-3 bg-brand-accent/10 rounded-lg text-brand-accent">
                            <CheckCircle size={24} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                            <p className="text-gray-400">{feature.desc}</p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </PageTransition>
  );
};

export default WebDevelopment;