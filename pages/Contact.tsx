import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, Mail, MapPin } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [focused, setFocused] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const MotionDiv = motion.div as any;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormState({ name: '', email: '', message: '' });
      setTimeout(() => setIsSuccess(false), 5000);
    }, 2000);
  };

  const InputField = ({ label, name, type = 'text', textarea = false }: any) => {
    const isFocused = focused === name;
    const hasValue = formState[name as keyof typeof formState].length > 0;
    const active = isFocused || hasValue;

    return (
      <div className="relative mb-8">
        <label
          className={`absolute left-0 transition-all duration-300 pointer-events-none ${
            active 
              ? '-top-6 text-sm text-brand-accent' 
              : 'top-2 text-gray-500'
          }`}
        >
          {label}
        </label>
        {textarea ? (
          <textarea
            name={name}
            value={formState[name as keyof typeof formState]}
            onChange={(e) => setFormState({ ...formState, [name]: e.target.value })}
            onFocus={() => setFocused(name)}
            onBlur={() => setFocused(null)}
            className="w-full bg-transparent border-b border-gray-700 py-2 text-white focus:outline-none focus:border-brand-accent transition-colors resize-none h-32"
          />
        ) : (
          <input
            type={type}
            name={name}
            value={formState[name as keyof typeof formState]}
            onChange={(e) => setFormState({ ...formState, [name]: e.target.value })}
            onFocus={() => setFocused(name)}
            onBlur={() => setFocused(null)}
            className="w-full bg-transparent border-b border-gray-700 py-2 text-white focus:outline-none focus:border-brand-accent transition-colors"
          />
        )}
        <div className={`absolute bottom-0 left-0 h-0.5 bg-brand-accent transition-all duration-300 ${active ? 'w-full' : 'w-0'}`} />
      </div>
    );
  };

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 min-h-[80vh] flex items-center">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 w-full">
          
          {/* Info Side */}
          <MotionDiv
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
              Alkossunk <br />
              <span className="text-brand-glow">Valami Igazit.</span>
            </h1>
            <p className="text-gray-400 mb-12 text-lg">
              Van egy projekted? Legyen szó komplex kódról vagy kreatív produkcióról, 
              a Hubay Works készen áll, hogy életre keltse az elképzeléseidet.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-brand-accent">
                  <Mail />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-medium">contact@hubayworks.com</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-brand-accent">
                  <MapPin />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Helyszín</p>
                  <p className="font-medium">Budapest, Hungary / Globális Remote</p>
                </div>
              </div>
            </div>
          </MotionDiv>

          {/* Form Side */}
          <MotionDiv
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-brand-surface/30 p-8 md:p-12 rounded-3xl border border-white/5 backdrop-blur-sm"
          >
            <form onSubmit={handleSubmit}>
              <InputField label="Neved" name="name" />
              <InputField label="Email címed" name="email" type="email" />
              <InputField label="Mesélj a projektedről" name="message" textarea />

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full relative h-14 bg-gradient-to-r from-brand-accent to-brand-glow rounded-xl text-white font-bold overflow-hidden group disabled:opacity-70"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {isSubmitting ? (
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : isSuccess ? (
                    <>Sikeresen elküldve <CheckCircle size={20} /></>
                  ) : (
                    <>Üzenet küldése <Send size={20} /></>
                  )}
                </span>
              </button>
            </form>
            
            <AnimatePresence>
                {isSuccess && (
                    <MotionDiv 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mt-4 p-4 bg-green-500/10 border border-green-500/20 rounded-lg text-green-400 text-center text-sm"
                    >
                        Köszönöm a megkeresést! Hamarosan válaszolok.
                    </MotionDiv>
                )}
            </AnimatePresence>
          </MotionDiv>

        </div>
      </div>
    </PageTransition>
  );
};

export default Contact;