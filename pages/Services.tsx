import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Monitor, Database, Shield, Zap, Palette, ArrowRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { Service } from '../types';

const services: Service[] = [
  {
    id: 'web-dev',
    title: 'Webalkalmazás Fejlesztés',
    description: 'Full-stack megoldások React, Node.js és modern felhő infrastruktúra használatával. Teljesítmény-orientált megközelítés.',
    icon: <Monitor className="w-8 h-8" />,
    path: '/services/web-development'
  },
  {
    id: 'sys-arch',
    title: 'Rendszerarchitektúra',
    description: 'Skálázható, robusztus és biztonságos IT infrastruktúrák tervezése növekvő vállalkozások számára.',
    icon: <Database className="w-8 h-8" />,
    path: '/services/system-architecture'
  },
  {
    id: 'cyber-sec',
    title: 'Biztonsági Auditok',
    description: 'Átfogó sebezhetőségi vizsgálatok és biztonsági megerősítés digitális eszközeid számára.',
    icon: <Shield className="w-8 h-8" />,
    path: '/services/security-audits'
  },
  {
    id: 'automation',
    title: 'Folyamat Automatizálás',
    description: 'Munkafolyamatok egyszerűsítése egyedi szkriptekkel, botokkal és integrációs eszközökkel az időmegtakarítás érdekében.',
    icon: <Zap className="w-8 h-8" />,
    path: '/services/process-automation'
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    description: 'Intuitív, akadálymentes és gyönyörű felhasználói felületek tervezése a felhasználói élményt szem előtt tartva.',
    icon: <Palette className="w-8 h-8" />,
    path: '/services/ui-ux-design'
  },
];

const Services: React.FC = () => {
  const MotionH1 = motion.h1 as any;
  const MotionP = motion.p as any;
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
            Szolgáltatások & <span className="text-brand-accent">Szakértelem</span>
          </MotionH1>
          <MotionP 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto mb-8"
          >
            Átfogó digitális megoldások a modern korra szabva.
          </MotionP>
          <MotionDiv
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="inline-block"
          >
             <h2 className="text-2xl font-display font-semibold text-brand-glow">
                Kedvenc Témáim
             </h2>
             <div className="h-1 w-full bg-brand-accent/50 rounded-full mt-2" />
          </MotionDiv>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Link to={service.path} key={service.id} className="block h-full">
              <MotionDiv
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -10, transition: { duration: 0.2 } }}
                className="h-full bg-brand-surface/50 border border-white/5 p-8 rounded-2xl hover:bg-brand-surface hover:border-brand-accent/30 hover:shadow-[0_0_30px_rgba(13,148,136,0.15)] transition-all group relative overflow-hidden flex flex-col"
              >
                {/* Hover Gradient Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10 flex-grow">
                  <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-gray-300 group-hover:text-brand-accent group-hover:bg-brand-accent/10 transition-colors mb-6">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-brand-accent transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>
                
                <div className="relative z-10 flex items-center text-brand-accent font-medium mt-auto group-hover:translate-x-2 transition-transform">
                  Részletek <ArrowRight className="ml-2 w-4 h-4" />
                </div>
              </MotionDiv>
            </Link>
          ))}
        </div>
      </div>
    </PageTransition>
  );
};

export default Services;