/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, lazy, Suspense } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Header from './components/Header';
import Footer from './components/Footer';
import Preloader from './components/Preloader';
import { AppView, Workshop } from './types';
import { ReactLenis } from 'lenis/react';

// Lazy loading views for performance
const Hero = lazy(() => import('./components/Hero'));
const AboutMe = lazy(() => import('./components/AboutMe'));
const Courses = lazy(() => import('./components/Courses'));
const Workshops = lazy(() => import('./components/Workshops'));
const Contact = lazy(() => import('./components/Contact'));

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [selectedWorkshopDirectly, setSelectedWorkshopDirectly] = useState<Workshop | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const handleSelectWorkshopDirectlyFromHero = (workshop: Workshop) => {
    setSelectedWorkshopDirectly(workshop);
    setCurrentView('workshops');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClearDirectSelection = () => {
    setSelectedWorkshopDirectly(null);
  };

  const handleViewChange = (view: AppView) => {
    setCurrentView(view);
    if (view === 'workshops') {
      setSelectedWorkshopDirectly(null);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const pageVariants = {
    initial: { opacity: 0, filter: 'blur(20px)', scale: 0.98 },
    enter: { opacity: 1, filter: 'blur(0px)', scale: 1, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] as any } },
    exit: { opacity: 0, filter: 'blur(20px)', scale: 1.02, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as any } }
  };

  return (
    <ReactLenis root options={{ lerp: 0.05, smoothWheel: true }}>
      <AnimatePresence mode="wait">
        {isLoading && <Preloader key="preloader" onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>
      <div className="min-h-screen bg-paper flex flex-col justify-between selection:bg-sage/30 selection:text-charcoal font-sans text-charcoal relative">
        <div className="noise"></div>
        
        <Header currentView={currentView} onViewChange={handleViewChange} />

        <main className="relative flex-grow flex flex-col">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial="initial"
              animate="enter"
              exit="exit"
              variants={pageVariants}
              className="flex-grow flex flex-col"
            >
              <Suspense fallback={<div className="flex-grow flex items-center justify-center min-h-[50vh]"><div className="w-8 h-8 border-2 border-terracotta border-t-transparent rounded-full animate-spin"></div></div>}>
                {currentView === 'home' && (
                  <Hero
                    onViewChange={handleViewChange}
                    onSelectWorkshop={handleSelectWorkshopDirectlyFromHero}
                  />
                )}
                {currentView === 'about' && <AboutMe />}
                {currentView === 'courses' && <Courses onViewChange={handleViewChange} />}
                {currentView === 'workshops' && (
                  <Workshops
                    onSelectWorkshopDirectly={selectedWorkshopDirectly}
                    onClearDirectSelection={handleClearDirectSelection}
                  />
                )}
                {currentView === 'contact' && <Contact />}
              </Suspense>
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer />
      </div>
    </ReactLenis>
  );
}


