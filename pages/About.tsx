import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Coffee, Heart, Briefcase } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const companies = [
  "TechGiant Corp", "CreativeStudios", "FinSystem Global", "StartUp Inc.", "FutureVision", "CodeMasters", "CloudNet"
];

const About: React.FC = () => {
  const MotionDiv = motion.div as any;

  return (
    <PageTransition>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        
        {/* Founder's Journal Header */}
        <div className="relative mb-16 md:mb-24 text-center">
            <MotionDiv
                initial={{ rotate: -5, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.8, type: "spring" }}
                className="inline-block"
            >
                <h1 className="text-4xl md:text-7xl font-hand text-brand-glow mb-4 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]">
                    Alapítói Napló
                </h1>
                <div className="h-1 w-full bg-brand-accent rounded-full opacity-50" />
            </MotionDiv>
            <p className="mt-4 text-gray-500 font-mono text-xs md:text-sm">Bejegyzés #001 // SYSTEM_INIT: TRUE</p>
        </div>

        {/* Content Section - "Hand-drawn" container */}
        <MotionDiv 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative bg-[#1a2336] p-6 md:p-12 mb-20 hand-border border-2 border-brand-accent/30 shadow-[0_0_50px_rgba(0,0,0,0.3)]"
        >
            {/* Decorative tape */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-32 h-8 bg-gray-600/50 backdrop-blur rotate-2" />

            <div className="flex flex-col md:flex-row gap-12 items-start">
                
                {/* Profile Picture Column */}
                <div className="w-full md:w-1/3 flex justify-center md:justify-start shrink-0">
                    <div className="relative group">
                        <div className="absolute inset-0 bg-brand-accent rounded-2xl rotate-3 group-hover:rotate-6 transition-transform duration-300 opacity-50"></div>
                        <img 
                            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                            alt="Hubay Ferenc" 
                            className="relative w-64 h-64 md:w-full md:h-auto object-cover rounded-2xl border-2 border-white/10 shadow-2xl grayscale group-hover:grayscale-0 transition-all duration-500"
                        />
                    </div>
                </div>

                {/* Text Content Column */}
                <div className="w-full md:w-2/3 prose prose-invert prose-lg max-w-none font-sans">
                    <h2 className="flex items-center gap-3 text-2xl font-bold text-white mb-6">
                        <Terminal className="text-brand-accent shrink-0" />
                        Hello, World. Hubay Ferenc vagyok.
                    </h2>
                    <p className="text-gray-300 leading-relaxed mb-6">
                        Nem illek bele a skatulyákba. Próbáltam, de szűkös volt, és rossz volt a világítás.
                    </p>
                    <p className="text-gray-300 leading-relaxed mb-6">
                        A Hubay Works nem csak egy cég; ez a tökéletesség iránti megszállottságom eredménye. 
                        Fejlesztő vagyok, aki képkocka/másodpercben álmodik, és producer, aki algoritmusokban gondolkodik.
                        Az utam nem volt egyenes vonal – a tanulás, a kudarc és az optimalizálás <span className="text-brand-glow font-bold">rekurzív ciklusa</span> volt.
                    </p>
                    <p className="text-gray-300 leading-relaxed">
                        Ezt a márkát azoknak a vizionáriusoknak építettem, akik tudják, hogy az "elég jó" egy hiba, nem pedig funkció. 
                        Akár felhőinfrastruktúrát tervezek, akár egy filmes jelenetet fényezek, a cél mindig ugyanaz: 
                        <span className="italic text-white"> érzelmeket kiváltani a technológia révén.</span>
                    </p>
                    
                    <div className="my-10 border-l-4 border-brand-glow pl-6 italic text-gray-400">
                        "A kód a gépeknek írt költészet. A design az embereknek írt költészet. Én mindkettőt beszélem."
                    </div>

                    <div className="flex gap-6 mt-12">
                    <div className="flex flex-col items-center gap-2">
                            <div className="p-3 bg-white/5 rounded-full"><Coffee size={24} className="text-yellow-400"/></div>
                            <span className="text-xs text-gray-500 font-mono">Koffein</span>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                            <div className="p-3 bg-white/5 rounded-full"><Heart size={24} className="text-red-500"/></div>
                            <span className="text-xs text-gray-500 font-mono">Szenvedély</span>
                    </div>
                    </div>
                </div>
            </div>
        </MotionDiv>

        {/* Companies Carousel */}
        <div className="py-12 border-t border-white/5">
            <h3 className="text-center text-xl font-display font-bold text-gray-400 mb-12 flex items-center justify-center gap-2">
                <Briefcase size={20} />
                Cégek, ahol dolgoztam
            </h3>
            
            <div className="relative w-full overflow-hidden bg-white/5 py-8 rounded-2xl border border-white/5">
                {/* Gradient Masks */}
                <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-brand-dark via-brand-dark/80 to-transparent z-10" />
                <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-brand-dark via-brand-dark/80 to-transparent z-10" />

                <div className="flex overflow-hidden">
                    {/* Double the list for seamless loop */}
                    <MotionDiv 
                        className="flex gap-12 px-12"
                        animate={{ x: "-50%" }}
                        transition={{ 
                            repeat: Infinity, 
                            ease: "linear", 
                            duration: 20 
                        }}
                        style={{ width: "fit-content", display: "flex" }}
                        whileHover={{ animationPlayState: "paused" }}
                    >
                        {[...companies, ...companies, ...companies].map((company, idx) => (
                            <div 
                                key={idx} 
                                className="flex items-center justify-center shrink-0 grayscale hover:grayscale-0 transition-all duration-300 opacity-50 hover:opacity-100 hover:scale-110 cursor-default"
                            >
                                <div className="text-2xl font-bold font-display text-white border-2 border-white/20 px-6 py-2 rounded-lg">
                                    {company}
                                </div>
                            </div>
                        ))}
                    </MotionDiv>
                </div>
            </div>
        </div>

      </div>
    </PageTransition>
  );
};

export default About;