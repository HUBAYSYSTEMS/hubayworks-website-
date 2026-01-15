import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Zap, GitPullRequest, Bot, Sliders } from 'lucide-react';
import PageTransition from '../../components/PageTransition';

const ProcessAutomation: React.FC = () => {
  const MotionDiv = motion.div as any;

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <Link to="/services" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
          <ArrowLeft className="mr-2" size={20} /> Vissza a szolgáltatásokhoz
        </Link>
        
        <div className="text-center mb-16">
            <MotionDiv initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
                <div className="w-20 h-20 bg-brand-accent/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Zap className="w-10 h-10 text-brand-accent" />
                </div>
                <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
                    Folyamat <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-brand-glow">Automatizálás</span>
                </h1>
                <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                    Szabadítsa fel csapatát az ismétlődő feladatok alól. Automatizálunk, integrálunk és optimalizálunk, hogy Ön az értékteremtésre fókuszálhasson.
                </p>
            </MotionDiv>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            <div className="bg-brand-surface p-8 rounded-2xl border border-white/5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Bot size={100} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Chatbotok és AI Asszisztensek</h3>
                <p className="text-gray-400 mb-4">
                    24/7 ügyfélszolgálat és belső tudásbázis kezelés modern LLM (Large Language Model) alapú megoldásokkal.
                </p>
                <ul className="list-disc list-inside text-gray-500 text-sm">
                    <li>OpenAI / Claude integráció</li>
                    <li>Egyedi tudásbázis (RAG)</li>
                </ul>
            </div>

            <div className="bg-brand-surface p-8 rounded-2xl border border-white/5 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <GitPullRequest size={100} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Rendszer Integrációk</h3>
                <p className="text-gray-400 mb-4">
                    Különböző szoftverek (CRM, ERP, Billing) összekötése. Adatszinkronizáció és munkafolyamat vezérlés emberi beavatkozás nélkül.
                </p>
                 <ul className="list-disc list-inside text-gray-500 text-sm">
                    <li>API alapú kommunikáció</li>
                    <li>Zapier / n8n megoldások</li>
                </ul>
            </div>
            
            <div className="bg-brand-surface p-8 rounded-2xl border border-white/5 relative overflow-hidden group md:col-span-2">
                 <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Sliders size={100} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Egyedi Szkriptek & Eszközök</h3>
                <p className="text-gray-400">
                    Speciális üzleti problémákra írt Python vagy Node.js szkriptek. Adatfeldolgozás, riport generálás, vagy bármi, ami manuálisan órákig tartana, de mi másodpercekre csökkentjük.
                </p>
            </div>
        </div>

        <div className="text-center">
            <Link 
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-brand-dark font-bold rounded-full hover:bg-gray-100 transition-colors"
            >
              Automatizáljunk <Zap size={18} fill="currentColor" />
            </Link>
        </div>
      </div>
    </PageTransition>
  );
};

export default ProcessAutomation;