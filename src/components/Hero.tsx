/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef } from 'react';
import { AppView, Workshop } from '../types';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import BreathingAnchor from './BreathingAnchor';
import Approach from './Approach';
import FeaturedWorkshops from './FeaturedWorkshops';
import ninaWatercolor from '../assets/images/nina-rodenjohann-watercolor.jpeg';
import SplitText from './SplitText';
import MagneticButton from './MagneticButton';

interface HeroProps {
  onViewChange: (view: AppView) => void;
  onSelectWorkshop: (workshop: Workshop) => void;
}

export default function Hero({ onViewChange, onSelectWorkshop }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 0.4], ["0vh", "-80vh"]);
  const textScale = useTransform(scrollYProgress, [0, 0.4], [1, 1.5]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  
  const imageY = useTransform(scrollYProgress, [0, 0.5], ["-12vh", "15vh"]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5], [0.82, 1.45]);
  
  const imageOpacity = useTransform(scrollYProgress, [0.8, 1], [1, 0]);

  return (
    <div className="w-full flex flex-col items-center overflow-visible bg-paper relative">
      
      {/* 1. SEAMLESS HERO CANVAS */}
      <section 
        ref={heroRef}
        className="relative w-full h-[250vh]"
      >
        <div className="sticky top-0 w-full h-screen overflow-hidden flex flex-col items-center justify-center bg-paper">
          
          {/* Background portrait perfectly centered initially */}
          <motion.div 
            style={{ scale: imageScale, y: imageY, opacity: imageOpacity }}
            className="absolute inset-0 w-full h-full flex items-center justify-center z-0 pointer-events-none"
          >
            <img 
              src={ninaWatercolor} 
              alt="Nina Rodenjohann Watercolor" 
              className="w-[120vw] h-[120vh] max-w-none max-h-none md:w-full md:h-full md:max-h-[85vh] object-cover md:object-contain object-top md:max-w-5xl mx-auto pt-2 md:pt-4 mix-blend-multiply"
              referrerPolicy="no-referrer"
              loading="eager"
              fetchPriority="high"
            />
          </motion.div>

          {/* Centered Editorial Content Overlay */}
          <motion.div 
            style={{ opacity: textOpacity, y: textY, scale: textScale }}
            className="relative z-10 w-full max-w-[90rem] h-screen flex flex-col justify-center items-center px-6 pointer-events-none pt-[10vh] text-charcoal"
          >
            <div className="w-full flex flex-col items-center justify-center relative">
              <h1 className="font-serif text-center flex flex-col items-center select-none w-full relative z-20">
                <SplitText 
                  text="Yoga &" 
                  className="font-thin text-[20vw] sm:text-[18vw] md:text-[15vw] lg:text-[14vw] tracking-tighter leading-[0.85] mb-1 justify-center w-full block text-charcoal"
                  delay={0.1}
                />
                <SplitText 
                  text="Pädagogik" 
                  className="font-thin italic text-[20vw] sm:text-[18vw] md:text-[15vw] lg:text-[14vw] tracking-tighter leading-[0.85] justify-center w-full block text-charcoal/90"
                  delay={0.3}
                />
              </h1>
            </div>

            {/* Tagline */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-auto w-full max-w-xl mt-12 flex flex-col items-center text-center"
            >
              <p className="font-sans text-sm md:text-base lg:text-lg text-charcoal/80 font-light leading-relaxed text-balance uppercase tracking-widest max-w-md">
                Synthese aus pädagogischer Expertise und achtsamer Praxis.
              </p>
            </motion.div>
          </motion.div>

          {/* Scroll cue, fades with text */}
          <motion.div 
            style={{ opacity: textOpacity }}
            className="absolute bottom-8 z-30 flex flex-col items-center gap-2 text-charcoal/40"
          >
            <div className="w-[1px] h-10 bg-charcoal/20 overflow-hidden relative">
               <motion.div 
                 animate={{ y: ['-100%', '100%'] }} 
                 transition={{ repeat: Infinity, duration: 1.8, ease: 'linear' }}
                 className="w-full h-full bg-charcoal/60"
               />
            </div>
            <span className="font-sans text-[9px] font-bold uppercase tracking-[0.25em] text-charcoal-light">Scrollen</span>
          </motion.div>

        </div>
      </section>

      {/* 2. SPLIT VIEW SCROLLING LIST */}
      <Approach />

      {/* 3. THE DECK: FEATURED WORKSHOPS */}
      <FeaturedWorkshops onViewChange={onViewChange} onSelectWorkshop={onSelectWorkshop} />
      
      <BreathingAnchor />
      
      {/* 4. WAITLIST (Rounded floating card style) */}
      <section className="w-full max-w-5xl mx-auto mb-20 md:mb-32 px-6">
         <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
           className="bg-stone/80 rounded-[2rem] sm:rounded-[3rem] p-8 sm:p-12 lg:p-20 text-center flex flex-col items-center border border-charcoal/5 shadow-sm"
         >
           <h2 className="font-serif font-light text-4xl lg:text-6xl tracking-tighter mb-8 text-charcoal">
             Warteliste <span className="italic text-terracotta">2027</span>.
           </h2>
           <p className="font-sans text-charcoal/70 text-xl lg:text-2xl font-medium max-w-2xl mx-auto mb-12 leading-relaxed text-balance">
             Aufgrund der pädagogisch angepassten Gruppengrößen sind alle fortlaufenden Kurse belegt. Du kannst dich völlig unverbindlich anmelden.
           </p>
           <MagneticButton
             onClick={() => onViewChange('contact')}
             className="group inline-flex items-center gap-4 bg-charcoal text-paper px-8 py-5 rounded-full font-sans text-lg hover:bg-terracotta transition-colors duration-300 cursor-pointer"
             strength={30}
           >
             <span className="pointer-events-none">Zur Warteliste</span>
             <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300 pointer-events-none" />
           </MagneticButton>
         </motion.div>
      </section>

    </div>
  );
}

