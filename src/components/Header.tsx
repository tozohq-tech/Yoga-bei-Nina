/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Menu, X, BookOpen, Bookmark } from 'lucide-react';
import { useState, useEffect } from 'react';
import { AppView } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  currentView: AppView;
  onViewChange: (view: AppView) => void;
}

export default function Header({ currentView, onViewChange }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Header stays transparent for the first two viewports while Hero is playing its intro
      setScrolled(window.scrollY > window.innerHeight * 2);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    // Initial check
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: AppView; label: string; tabLabel: string; number: string; color: string }[] = [
    { id: 'home', label: 'Startseite', tabLabel: 'I. Start', number: '01', color: 'bg-sage/90 text-charcoal' },
    { id: 'about', label: 'Über mich', tabLabel: 'II. Leben', number: '02', color: 'bg-terracotta/90 text-paper' },
    { id: 'courses', label: 'Kurse', tabLabel: 'III. Kurse', number: '03', color: 'bg-olive/90 text-paper' },
    { id: 'workshops', label: 'Workshops', tabLabel: 'IV. Praxis', number: '04', color: 'bg-sand/90 text-charcoal' },
    { id: 'contact', label: 'Kontakt', tabLabel: 'V. Brief', number: '05', color: 'bg-charcoal/90 text-paper' },
  ];

  const handleNavClick = (view: AppView) => {
    setIsOpen(false);
    onViewChange(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* 2. MAIN HEADER WITH Logo AND Ribbon Button */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-500 ease-out ${
          scrolled && !isOpen ? 'py-4 bg-paper/80 backdrop-blur-xl border-b border-charcoal/5 shadow-sm' : 'py-8 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          <button
            onClick={() => handleNavClick('home')}
            data-cursor-text="Einband"
            aria-label="Zurück zur Startseite"
            className="group flex items-center gap-3 focus:outline-none overflow-hidden"
          >
            <motion.span 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className={`font-logo italic text-2xl sm:text-3xl md:text-4xl tracking-tight transition-colors duration-300 ${isOpen ? 'text-paper' : 'text-charcoal'}`}
            >
              Yoga bei Nina.
            </motion.span>
          </button>

          {/* Skeuomorphic Silk Ribbon Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            data-cursor-text={isOpen ? 'Schließen' : 'Inhaltsverzeichnis'}
            aria-label={isOpen ? "Menü schließen" : "Menü öffnen"}
            aria-expanded={isOpen}
            className="relative focus:outline-none flex flex-col items-center group cursor-pointer"
          >
            {/* The ribbon tail */}
            <motion.div
              animate={{ 
                height: isOpen ? '90px' : '75px',
                backgroundColor: isOpen ? '#C98A76' : '#9CA795'
              }}
              transition={{ type: 'spring', stiffness: 200, damping: 18 }}
              className="w-10 bg-sage rounded-b-sm absolute -top-8 flex flex-col items-center justify-end pb-3 shadow-md border-x border-b border-charcoal/15"
              style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 50% 85%, 0% 100%)' }}
            >
              {isOpen ? (
                <X className="w-4 h-4 text-paper mb-1" />
              ) : (
                <Menu className="w-4 h-4 text-paper mb-1 group-hover:scale-110 transition-transform" />
              )}
            </motion.div>
            
            {/* Hanging Label next to ribbon */}
            <span className="font-serif italic text-xs tracking-wide absolute top-12 text-charcoal/50 group-hover:text-charcoal transition-colors">
              {isOpen ? 'Zuklappen' : 'Blättern'}
            </span>
          </button>
        </div>
      </header>

      {/* 3. FULL SCREEN OVERLAY JOURNAL INDEX */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)' }}
            animate={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
            exit={{ clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)' }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 bg-charcoal z-40 flex flex-col justify-center journal-grid"
          >
            <div className="absolute inset-0 bg-charcoal/40 backdrop-blur-sm pointer-events-none"></div>

            <div className="max-w-7xl mx-auto w-full px-6 md:px-12 relative z-10 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
              
              {/* Left Column: Sketch/Editorial text */}
              <div className="hidden md:block col-span-4 border-r border-paper/10 pr-12 space-y-6">
                <span className="font-handwritten text-3xl text-sage block leading-none transform -rotate-3">
                  Wegweiser & Gedanken
                </span>
                <p className="font-serif italic text-paper/60 text-lg leading-relaxed">
                  "Yoga ist kein Übungsprogramm, sondern die Kunst, sich selbst im Alltag zuzuhören und ein reguliertes Nervensystem zu kultivieren."
                </p>
                <div className="pt-8">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-sage block mb-2">Ausbildung & Praxis</span>
                  <p className="font-sans text-xs text-paper/40 font-semibold uppercase tracking-wider">
                    Yoga-Ayurveda-Akademie Krefeld<br />
                    Iyengar Yoga Essen
                  </p>
                </div>
              </div>

              {/* Right Column: Menu Items */}
              <nav className="col-span-12 md:col-span-8 flex flex-col space-y-4 md:space-y-6 md:pl-12">
                <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-sage">
                  Kapitelübersicht
                </span>
                {navItems.map((item, i) => (
                  <div key={item.id} className="overflow-hidden">
                    <motion.button
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      exit={{ y: "-100%" }}
                      transition={{ 
                        duration: 0.8, 
                        delay: isOpen ? 0.2 + (i * 0.08) : 0, 
                        ease: [0.76, 0, 0.24, 1] 
                      }}
                      onClick={() => handleNavClick(item.id)}
                      data-cursor-text={`Kapitel ${item.number}`}
                      className="group flex items-baseline gap-6 focus:outline-none text-left"
                    >
                      <span className="font-sans font-bold text-sm md:text-base text-sage tracking-widest">
                        {item.number}
                      </span>
                      <span className={`font-serif text-4xl md:text-6xl lg:text-7xl tracking-tight transition-all duration-500 ${
                        currentView === item.id ? 'text-terracotta italic translate-x-3' : 'text-paper/65 hover:text-paper hover:translate-x-2'
                      }`}>
                        {item.label}
                      </span>
                    </motion.button>
                  </div>
                ))}
              </nav>
            </div>
            
            {/* Footer info in overlay */}
            <div className="absolute bottom-12 left-6 right-6 max-w-7xl mx-auto w-full px-6 md:px-12 flex flex-col sm:flex-row justify-between items-start sm:items-center text-paper/45 font-sans text-[10px] uppercase tracking-widest gap-4 sm:gap-0">
              <div>
                <span className="text-sage block mb-1 font-semibold">Social</span>
                <a href="#" className="hover:text-paper transition-colors block">Instagram</a>
              </div>
              <div className="sm:text-right">
                <span className="text-sage block mb-1 font-semibold">Kontakt</span>
                <a href="mailto:nina.rodenjohann@yoga-bei-nina.de" className="hover:text-paper transition-colors block">nina.rodenjohann@yoga-bei-nina.de</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

