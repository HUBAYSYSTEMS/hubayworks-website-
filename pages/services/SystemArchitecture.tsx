import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Server, Cloud, Database, Lock } from 'lucide-react';
import PageTransition from '../../components/PageTransition';

const SystemArchitecture: React.FC = () => {
  const MotionDiv = motion.div as any;

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <Link to="/services" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
          <ArrowLeft className="mr-2" size={20} /> Vissza a szolgáltatásokhoz
        </Link>
        
        <div className="text-center max-w-3xl mx-auto mb-20">
            <MotionDiv initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
                Rendszer<span className="text-brand-glow">architektúra</span>
                </h1>
                <p className="text-xl text-gray-300">
                    Stabil alapok nélkül nincs növekedés. Tervezünk és építünk olyan rendszereket, amelyek képesek kezelni a holnap kihívásait.
                </p>
            </MotionDiv>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
             <div className="bg-brand-surface/20 p-8 rounded-3xl border border-white/5">
                <Cloud className="w-12 h-12 text-brand-glow mb-6" />
                <h3 className="text-2xl font-bold text-white mb-4">Felhő Infrastruktúra</h3>
                <p className="text-gray-400 mb-6">AWS, Google Cloud vagy Azure alapú megoldások, amelyek automatikusan skálázódnak a terheléssel. Költséghatékony és megbízható működés.</p>
                <ul className="space-y-2 text-gray-300">
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-brand-glow rounded-full"/> Docker & Kubernetes</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-brand-glow rounded-full"/> Serverless megoldások</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-brand-glow rounded-full"/> CI/CD pipeline-ok</li>
                </ul>
             </div>

             <div className="bg-brand-surface/20 p-8 rounded-3xl border border-white/5">
                <Database className="w-12 h-12 text-brand-accent mb-6" />
                <h3 className="text-2xl font-bold text-white mb-4">Adatbázis Tervezés</h3>
                <p className="text-gray-400 mb-6">Optimális adatmodellek tervezése SQL és NoSQL alapokon. Biztosítjuk az adatok integritását, biztonságát és a gyors lekérdezéseket.</p>
                <ul className="space-y-2 text-gray-300">
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-brand-accent rounded-full"/> PostgreSQL, MongoDB, Redis</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-brand-accent rounded-full"/> Adatmigráció és backup</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-brand-accent rounded-full"/> Magas rendelkezésre állás</li>
                </ul>
             </div>
        </div>

        <div className="bg-gradient-to-r from-brand-accent/20 to-brand-glow/20 rounded-3xl p-12 text-center border border-white/10">
            <h2 className="text-3xl font-bold text-white mb-6">Készen állsz a skálázásra?</h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                Ne hagyd, hogy a technikai adósság lassítsa a növekedést. Kérj konzultációt és tervezzük meg együtt a rendszered jövőjét.
            </p>
            <Link 
              to="/contact"
              className="inline-block px-8 py-4 bg-white text-brand-dark font-bold rounded-lg hover:bg-gray-100 transition-colors"
            >
              Kapcsolatfelvétel
            </Link>
        </div>
      </div>
    </PageTransition>
  );
};

export default SystemArchitecture;