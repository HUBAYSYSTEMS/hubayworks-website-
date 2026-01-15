import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, Lock, Eye, AlertTriangle } from 'lucide-react';
import PageTransition from '../../components/PageTransition';

const SecurityAudits: React.FC = () => {
  const MotionDiv = motion.div as any;

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <Link to="/services" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
          <ArrowLeft className="mr-2" size={20} /> Vissza a szolgáltatásokhoz
        </Link>
        
        <div className="flex flex-col md:flex-row gap-12 items-center mb-20">
            <div className="flex-1">
                <MotionDiv initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-500/10 text-red-400 rounded-full text-sm font-medium mb-6 border border-red-500/20">
                        <ShieldCheck size={16} /> Cyber Security First
                    </div>
                    <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
                        Biztonsági <span className="text-red-500">Auditok</span>
                    </h1>
                    <p className="text-xl text-gray-300 leading-relaxed">
                        A digitális világban a biztonság nem opció, hanem alapkövetelmény. Feltárjuk a sebezhetőségeket, mielőtt a támadók tennék meg. Védjük az adataidat és a hírnevedet.
                    </p>
                </MotionDiv>
            </div>
            <div className="flex-1 flex justify-center">
                <ShieldCheck size={200} className="text-brand-surface stroke-1 fill-brand-accent/20 drop-shadow-[0_0_50px_rgba(239,68,68,0.3)]" />
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 bg-brand-surface rounded-2xl border border-white/5 hover:border-red-500/50 transition-colors">
                <Eye className="w-10 h-10 text-brand-glow mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Penetration Testing</h3>
                <p className="text-gray-400 text-sm">Szimulált támadásokkal teszteljük rendszerei ellenálló képességét, hogy megtaláljuk a gyenge pontokat.</p>
            </div>
            <div className="p-8 bg-brand-surface rounded-2xl border border-white/5 hover:border-red-500/50 transition-colors">
                <Lock className="w-10 h-10 text-brand-accent mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Kódvizsgálat</h3>
                <p className="text-gray-400 text-sm">Mélyreható forráskód elemzés, biztonsági rések és best-practice sértések kiszűrése.</p>
            </div>
            <div className="p-8 bg-brand-surface rounded-2xl border border-white/5 hover:border-red-500/50 transition-colors">
                <AlertTriangle className="w-10 h-10 text-red-500 mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">GDPR Megfelelőség</h3>
                <p className="text-gray-400 text-sm">Adatvédelmi folyamatok átvilágítása, hogy megfeleljen a jogszabályi előírásoknak.</p>
            </div>
        </div>

        <div className="mt-20 text-center">
            <Link 
              to="/contact"
              className="inline-block px-8 py-4 bg-transparent border border-red-500 text-red-400 hover:bg-red-500 hover:text-white font-bold rounded-lg transition-all"
            >
              Audit kérése
            </Link>
        </div>
      </div>
    </PageTransition>
  );
};

export default SecurityAudits;