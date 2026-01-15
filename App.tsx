import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CookieConsent from './components/CookieConsent';
import Home from './pages/Home';
import Services from './pages/Services';
import Pricing from './pages/Pricing';
import About from './pages/About';
import Contact from './pages/Contact';

// Service Pages
import WebDevelopment from './pages/services/WebDevelopment';
import SystemArchitecture from './pages/services/SystemArchitecture';
import SecurityAudits from './pages/services/SecurityAudits';
import ProcessAutomation from './pages/services/ProcessAutomation';
import UiUxDesign from './pages/services/UiUxDesign';

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        
        {/* Service Detail Routes */}
        <Route path="/services/web-development" element={<WebDevelopment />} />
        <Route path="/services/system-architecture" element={<SystemArchitecture />} />
        <Route path="/services/security-audits" element={<SecurityAudits />} />
        <Route path="/services/process-automation" element={<ProcessAutomation />} />
        <Route path="/services/ui-ux-design" element={<UiUxDesign />} />

        <Route path="/pricing" element={<Pricing />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </AnimatePresence>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-brand-dark text-slate-100 font-sans selection:bg-brand-accent selection:text-white">
        <Navbar />
        <main className="flex-grow">
          <AnimatedRoutes />
        </main>
        <Footer />
        <CookieConsent />
      </div>
    </Router>
  );
};

export default App;