import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Palette, Layout, MousePointer, Smartphone } from 'lucide-react';
import PageTransition from '../../components/PageTransition';

const UiUxDesign: React.FC = () => {
  const MotionDiv = motion.div as any;

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <Link to="/services" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
          <ArrowLeft className="mr-2" size={20} /> Vissza a szolgáltatásokhoz
        </Link>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
            <MotionDiv 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
            >
                <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-8">
                    UI/UX <br /> <span className="text-brand-accent">Design</span>
                </h1>
                <p className="text-xl text-gray-300 mb-8">
                    A jó design nem csak arról szól, hogyan néz ki valami, hanem arról is, hogyan működik. Intuitív, gyönyörű és felhasználóbarát felületeket tervezünk.
                </p>
                <div className="flex gap-4">
                    <div className="px-4 py-2 bg-teal-500/20 rounded-lg text-teal-300 border border-teal-500/30">Figma</div>
                    <div className="px-4 py-2 bg-cyan-500/20 rounded-lg text-cyan-300 border border-cyan-500/30">Prototyping</div>
                    <div className="px-4 py-2 bg-blue-500/20 rounded-lg text-blue-300 border border-blue-500/30">User Research</div>
                </div>
            </MotionDiv>
            
            <MotionDiv 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative"
            >
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-accent to-brand-glow blur-[100px] opacity-30" />
                <div className="relative bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm rotate-3 hover:rotate-0 transition-transform duration-500">
                    <div className="flex gap-2 mb-4">
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500" />
                        <div className="w-3 h-3 rounded-full bg-green-500" />
                    </div>
                    <div className="space-y-4">
                        <div className="h-40 bg-white/10 rounded-xl w-full" />
                        <div className="flex gap-4">
                            <div className="h-20 bg-white/10 rounded-xl w-1/3" />
                            <div className="h-20 bg-white/10 rounded-xl w-2/3" />
                        </div>
                    </div>
                </div>
            </MotionDiv>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
                { icon: <Layout />, title: "Drótvázak & Tervezés", text: "Az ötlettől a vizuális struktúráig. Megtervezzük az információáramlást." },
                { icon: <Palette />, title: "Visual Design", text: "Modern, esztétikus megjelenés, ami illeszkedik a márkádhoz." },
                { icon: <MousePointer />, title: "Interakció", text: "Mikro-animációk és tranzíciók, amik élvezetessé teszik a használatot." }
            ].map((item, idx) => (
                <div key={idx} className="p-8 bg-brand-surface/50 border border-white/5 rounded-2xl hover:bg-brand-surface transition-colors">
                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white mb-4">
                        {item.icon}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-gray-400">{item.text}</p>
                </div>
            ))}
        </div>
        
        <div className="mt-20 flex justify-center">
             <Link 
              to="/contact"
              className="px-8 py-4 bg-gradient-to-r from-brand-accent to-brand-glow text-white font-bold rounded-lg hover:shadow-lg hover:shadow-brand-accent/30 transition-all"
            >
              Tervezzünk együtt
            </Link>
        </div>
      </div>
    </PageTransition>
  );
};

export default UiUxDesign;