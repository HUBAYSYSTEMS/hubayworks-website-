import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { PricingPlan } from '../types';

const plans: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Kezdő',
    price: '999€',
    features: ['Egyedi Landing Page', 'Alap SEO Beállítás', 'Mobilbarát Kialakítás', 'Kapcsolati Űrlap Integráció', '1 Hónap Támogatás'],
  },
  {
    id: 'pro',
    name: 'Profi',
    price: '2,499€',
    features: ['Teljes Webalkalmazás', 'CMS Integráció', 'Haladó Animációk', 'Analitika Beállítás', '3 Hónap Támogatás', 'Márka Identitás Csomag'],
    isFeatured: true,
  },
  {
    id: 'enterprise',
    name: 'Nagyvállalati',
    price: 'Egyedi',
    features: ['Komplex Rendszerarchitektúra', 'Felhő Infrastruktúra', 'Egyedi AI Integráció', 'Biztonsági Audit', 'Kiemelt 24/7 Támogatás', 'Dedikált Fejlesztő'],
  },
];

const Pricing: React.FC = () => {
  const MotionH1 = motion.h1 as any;
  const MotionDiv = motion.div as any;

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-20">
          <MotionH1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-bold text-white mb-6"
          >
            Átlátható <span className="text-brand-glow">Érték</span>
          </MotionH1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Válaszd ki a tökéletes csomagot a digitális átalakulásodhoz.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {plans.map((plan, index) => (
            <MotionDiv
              key={plan.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className={`relative p-8 rounded-3xl border ${
                plan.isFeatured 
                  ? 'bg-brand-surface/80 border-brand-accent shadow-[0_0_40px_rgba(13,148,136,0.2)] md:scale-110 z-10' 
                  : 'bg-brand-surface/30 border-white/10'
              } flex flex-col`}
            >
              {plan.isFeatured && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-accent text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg whitespace-nowrap">
                  Legnépszerűbb
                </div>
              )}

              <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-4xl font-display font-bold text-white">{plan.price}</span>
                {plan.price !== 'Egyedi' && <span className="text-gray-400">/projekt</span>}
              </div>

              <div className="space-y-4 mb-8 flex-grow">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className={`mt-1 p-0.5 rounded-full ${plan.isFeatured ? 'bg-brand-accent text-white' : 'bg-gray-700 text-gray-300'}`}>
                      <Check size={12} />
                    </div>
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <button className={`w-full py-4 rounded-xl font-bold transition-all duration-300 ${
                plan.isFeatured 
                  ? 'bg-gradient-to-r from-brand-accent to-brand-glow text-white hover:shadow-lg hover:shadow-brand-accent/25' 
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}>
                Kezdés
              </button>
            </MotionDiv>
          ))}
        </div>
      </div>
    </PageTransition>
  );
};

export default Pricing;