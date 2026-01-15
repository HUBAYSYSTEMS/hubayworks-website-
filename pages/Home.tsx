import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Code, Video, Globe, Sparkles, Zap } from 'lucide-react';
import PageTransition from '../components/PageTransition';

// Magnetic Button Wrapper for high-end tactile feel
const MagneticButton = ({ children, className }: { children?: React.ReactNode, className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current?.getBoundingClientRect() || { height: 0, width: 0, left: 0, top: 0 };
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    x.set(middleX * 0.3);
    y.set(middleY * 0.3);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Interactive Card Component with 3D Tilt and Mouse-following Border Glow
const FeatureCard = ({ icon, title, desc, delay }: { icon: React.ReactNode, title: string, desc: string, delay: number }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-12deg", "12deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = (mouseX / width) - 0.5;
    const yPct = (mouseY / height) - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6, ease: "easeOut" }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative group p-10 rounded-[2.5rem] bg-brand-surface/20 border border-white/5 hover:border-brand-accent/40 transition-colors cursor-default overflow-hidden backdrop-blur-sm"
    >
      <motion.div
        className="absolute inset-0 z-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700"
        style={{
          background: useTransform(
            [mouseXSpring, mouseYSpring],
            ([xS, yS]) => `radial-gradient(circle at ${(Number(xS) + 0.5) * 100}% ${(Number(yS) + 0.5) * 100}%, rgba(34, 211, 238, 0.12) 0%, transparent 70%)`
          )
        }}
      />

      <div style={{ transform: "translateZ(60px)" }} className="relative z-10">
        <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-brand-accent mb-8 group-hover:scale-110 group-hover:bg-brand-accent/15 group-hover:text-brand-glow transition-all duration-500 shadow-lg shadow-black/20">
          {icon}
        </div>
        <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-brand-glow transition-colors font-display tracking-tight">{title}</h3>
        <p className="text-gray-400 leading-relaxed font-light text-lg">{desc}</p>
        
        <div className="mt-8 flex items-center gap-3 text-brand-accent font-semibold opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-500 text-sm">
          FELFEDEZÉS <Zap size={14} className="fill-current" />
        </div>
      </div>
    </motion.div>
  );
};

const Home: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 30, stiffness: 200 };
  const spotlightX = useSpring(mouseX, springConfig);
  const spotlightY = useSpring(mouseY, springConfig);

  const heroX = useTransform(spotlightX, [0, 1920], [-15, 15]);
  const heroY = useTransform(spotlightY, [0, 1080], [-15, 15]);

  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleGlobalMouseMove);
    return () => window.removeEventListener('mousemove', handleGlobalMouseMove);
  }, [mouseX, mouseY]);

  return (
    <PageTransition>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <motion.div 
          className="fixed inset-0 pointer-events-none z-0 opacity-40 mix-blend-screen"
          style={{
            background: useTransform(
              [spotlightX, spotlightY],
              ([x, y]) => `radial-gradient(1000px circle at ${x}px ${y}px, rgba(13, 148, 136, 0.12), transparent 70%)`
            )
          }}
        />

        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div 
            animate={{ 
              rotate: [0, 360],
              scale: [1, 1.2, 1]
            }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-brand-accent/5 rounded-full blur-[160px]" 
          />
          <motion.div 
            animate={{ 
              rotate: [360, 0],
              scale: [1, 1.3, 1]
            }}
            transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-brand-glow/5 rounded-full blur-[160px]" 
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            style={{ x: heroX, y: heroY }}
          >
            <motion.div 
              whileHover={{ scale: 1.02, y: -2 }}
              className="inline-flex items-center gap-3 py-1.5 px-5 rounded-full bg-white/5 border border-white/10 text-brand-glow text-xs md:text-sm font-semibold mb-10 backdrop-blur-xl cursor-pointer shadow-2xl transition-all hover:bg-white/10"
            >
              <Sparkles size={16} className="text-brand-accent" />
              <span className="tracking-widest uppercase">Premium IT Productions</span>
            </motion.div>

            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-bold text-white mb-10 leading-[0.85] tracking-tighter">
              Ahol a <br />
              <motion.span 
                className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-brand-accent via-brand-glow to-brand-accent bg-[length:200%_auto]"
                animate={{ backgroundPosition: ["0% center", "200% center"] }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              >
                Innováció
              </motion.span> 
              <br /> és a <span className="italic font-light opacity-80 text-brand-glow/70">Lélek</span> <br /> összeér
            </h1>

            <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto mb-14 leading-relaxed font-light tracking-wide">
              Nagy teljesítményű architektúrák és érzelemgazdag vizuális élmények szimbiózisa. Alkotunk, hogy hassunk.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
              <MagneticButton>
                <Link
                  to="/services"
                  className="w-full sm:w-auto px-12 py-6 bg-white text-brand-dark font-black rounded-2xl hover:bg-brand-glow hover:text-brand-dark transition-all duration-300 flex items-center justify-center gap-4 group relative overflow-hidden shadow-[0_20px_50px_rgba(34,211,238,0.2)]"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-brand-accent to-brand-glow opacity-0 group-hover:opacity-10 transition-opacity" />
                  PROJEKTEK
                  <ArrowRight size={22} className="group-hover:translate-x-1.5 transition-transform" />
                </Link>
              </MagneticButton>

              <MagneticButton>
                <Link
                  to="/about"
                  className="w-full sm:w-auto px-12 py-6 bg-transparent border border-white/10 text-white font-semibold rounded-2xl hover:bg-white/5 hover:border-white/30 transition-all duration-300 backdrop-blur-md"
                >
                  AZ ALAPÍTÓ
                </Link>
              </MagneticButton>
            </div>
          </motion.div>
        </div>

        <motion.div 
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-40 hover:opacity-100 transition-opacity cursor-pointer group"
          onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="text-[10px] uppercase tracking-[0.4em] font-mono text-gray-500 group-hover:text-brand-glow transition-colors">Görgess le</span>
          <div className="w-7 h-12 border border-white/20 rounded-full flex justify-center p-2 group-hover:border-brand-accent/50 transition-colors">
            <motion.div 
              animate={{ height: ["20%", "70%", "20%"], y: [0, 6, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-0.5 bg-brand-accent rounded-full" 
            />
          </div>
        </motion.div>
      </section>

      <section className="py-40 bg-brand-dark relative z-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-end justify-between mb-28 gap-12">
            <div className="max-w-2xl">
              <motion.span 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-brand-accent font-mono text-xs tracking-[0.3em] uppercase mb-6 block font-bold"
              >
                // CORE EXPERTISE
              </motion.span>
              <h2 className="text-5xl md:text-7xl font-display font-bold text-white leading-tight">
                Minden pixelnek <br /><span className="text-brand-glow drop-shadow-[0_0_20px_rgba(34,211,238,0.3)]">digitális lelke van.</span>
              </h2>
            </div>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-gray-400 text-xl max-w-sm mb-4 font-light leading-relaxed"
            >
              Precíziós IT megoldások, amelyek nem ölik ki az emberi faktort, hanem felerősítik azt.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <FeatureCard 
              delay={0.1}
              icon={<Code size={34} />} 
              title="Modern Fejlesztés" 
              desc="React, TypeScript és Cloud-Native rendszerek. Skálázható kód, ami együtt nő a vízióddal." 
            />
            <FeatureCard 
              delay={0.2}
              icon={<Video size={34} />} 
              title="Vizuális Produkció" 
              desc="Történetmesélés 4K-ban. Cinematic videó és motion design, ami megragadja a tekintetet." 
            />
            <FeatureCard 
              delay={0.3}
              icon={<Globe size={34} />} 
              title="Globális Elérés" 
              desc="Rendszerek, amelyek határok nélkül működnek. Biztonságos, villámgyors és reszponzív." 
            />
          </div>
        </div>
      </section>

      <section className="py-32 relative overflow-hidden group">
        <div className="absolute inset-0 bg-brand-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-16 rounded-[4rem] border border-white/5 bg-white/[0.02] backdrop-blur-3xl relative overflow-hidden"
          >
             <div className="absolute -top-24 -right-24 w-64 h-64 bg-brand-glow/10 rounded-full blur-3xl" />
             <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-brand-accent/10 rounded-full blur-3xl" />
             
             <h3 className="text-3xl md:text-5xl font-display font-medium text-white/90 leading-tight max-w-4xl mx-auto">
                "A kód a jövő nyelve, de az érzelem az egyetlen dolog, ami örökké <span className="text-brand-accent">humán</span> marad."
             </h3>
             <div className="mt-12 h-px w-20 bg-gradient-to-r from-transparent via-brand-accent to-transparent mx-auto" />
             <p className="mt-8 text-brand-glow font-mono text-sm tracking-widest uppercase opacity-60 italic">HUBAY WORKS PHILOSOPHY</p>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Home;