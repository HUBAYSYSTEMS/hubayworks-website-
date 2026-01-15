import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Github, Twitter, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-dark border-t border-white/5 py-12 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-brand-accent/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-display font-bold text-white mb-4">
              HUBAY<span className="text-brand-accent">WORKS</span>
            </h3>
            <p className="text-gray-400 max-w-sm">
              Én nem írok hibákat, csak váratlan funkciókat.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-4">Navigáció</h4>
            <ul className="space-y-2">
              <li><Link to="/services" className="text-gray-400 hover:text-brand-accent transition-colors">Szolgáltatások</Link></li>
              <li><Link to="/pricing" className="text-gray-400 hover:text-brand-accent transition-colors">Árak</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-brand-accent transition-colors">Rólam</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-brand-accent transition-colors">Kapcsolat</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Közösség</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Github size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center border-t border-white/10 pt-8">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Hubay Works IT & Productions LLC. Minden jog fenntartva.
          </p>
          
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
            <Link to="/" className="text-sm text-brand-accent hover:text-white transition-colors">Vissza a főoldalra</Link>
            <button 
              onClick={scrollToTop}
              className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors group"
              aria-label="Ugrás a tetejére"
            >
              <ArrowUp size={20} className="text-gray-400 group-hover:text-white" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;