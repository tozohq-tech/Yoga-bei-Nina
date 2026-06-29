/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Award, GraduationCap, Briefcase, Heart } from 'lucide-react';
import { useCMS } from '../hooks/useCMS';
import { motion, AnimatePresence } from 'motion/react';
import ninaPortrait from '../assets/images/nina_watercolor_portrait_1782516411144.jpg';
import SplitText from './SplitText';
import ImageReveal from './ImageReveal';

export default function AboutMe() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'pedagogy' | 'experience' | 'yoga'>('all');
  const { bio: INSTRUCTOR_BIO, timeline: STORY_TIMELINE, qualifications: QUALIFICATIONS, fortbildungen: FORTBILDUNGEN, loading } = useCMS();

  if (loading || !INSTRUCTOR_BIO) return <div className="min-h-screen flex items-center justify-center font-sans text-sm tracking-widest uppercase">Laden...</div>;

  const filteredQualifications = activeCategory === 'all'
    ? QUALIFICATIONS
    : QUALIFICATIONS.filter((q: any) => q.category === activeCategory);

  return (
    <div className="w-full bg-paper relative overflow-hidden">
      
      {/* 1. HERO & INTRO */}
      <section className="w-full min-h-[90vh] flex flex-col justify-center relative pt-40 pb-20 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <div className="font-serif font-light text-6xl lg:text-8xl tracking-tight text-charcoal leading-none mb-10 text-balance">
              <SplitText text="Über" className="inline-flex mr-[0.2em]" delay={0.1} />
              <br />
              <SplitText text="Mich." className="italic text-terracotta inline-flex" delay={0.3} />
            </div>
            
            <div className="space-y-8 max-w-2xl pl-4 lg:pl-6 border-l border-terracotta/30">
              <p className="font-serif font-light text-3xl lg:text-4xl text-charcoal leading-tight text-balance">
                {INSTRUCTOR_BIO.introduction}
              </p>
              <p className="font-sans font-light text-lg lg:text-xl text-charcoal-light leading-relaxed">
                {INSTRUCTOR_BIO.philosophieText}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div 
              className="w-full max-w-md paper-card p-4 md:p-6 pb-16 md:pb-20 rounded-sm border border-charcoal/10 shadow-xl transform rotate-2 hover:rotate-1 transition-transform duration-500 relative bg-white"
              data-cursor-text="Portrait"
            >
               {/* Translucent angled washi tape */}
               <div className="washi-tape-angled -top-4 -right-4 bg-terracotta/20 mix-blend-multiply z-10 w-24 h-6 border-x border-dashed border-charcoal/10" />
               <div className="w-full aspect-[4/5] overflow-hidden rounded-sm bg-stone border border-charcoal/5 relative">
                  <ImageReveal 
                    src={ninaPortrait} 
                    alt="Nina Portrait" 
                    className="w-full h-full mix-blend-multiply opacity-95 grayscale-[15%] hover:grayscale-0 transition-all duration-700 brightness-[1.05] contrast-[1.05]"
                    delay={0.4}
                  />
               </div>
               
               {/* Handwritten caption */}
               <div className="absolute bottom-5 md:bottom-8 left-0 right-0 text-center">
                 <span className="font-handwritten text-xl md:text-2xl text-charcoal/70 leading-none -rotate-2 inline-block">
                   Nina Rodenjohann
                 </span>
               </div>
            </div>
          </motion.div>
          
        </div>
      </section>

      {/* 2. MEIN WEG ZUM YOGA (TIMELINE) */}
      <section className="w-full py-20 md:py-32 px-6 lg:px-12 bg-paper relative border-t border-charcoal/5">
        <div className="absolute inset-0 z-0 opacity-[0.03] journal-grid pointer-events-none" />
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 relative items-start z-10">
          
          <div className="w-full lg:w-4/12 lg:sticky lg:top-32 h-fit flex flex-col">
            <span className="font-handwritten text-3xl text-terracotta -rotate-2 mb-2 block">
              Einblick & Werdegang
            </span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-serif font-light text-5xl lg:text-7xl tracking-tight text-charcoal leading-[1.1] mb-8"
            >
              Mein <br /><span className="italic text-sage">Weg.</span>
            </motion.h2>
            <p className="text-charcoal-light text-lg lg:text-xl font-sans font-light leading-relaxed mb-12 max-w-md">
              Von der ersten Yogastunde bis zur Spezialisierung auf traumasensibles Unterrichten. Eine Reise der kontinuierlichen Weiterentwicklung.
            </p>
          </div>

          <div className="w-full lg:w-8/12 relative pl-8 md:pl-12">
            {/* Stitched vintage thread running vertically */}
            <div className="absolute left-[15px] md:left-[19px] top-12 bottom-12 w-[2px] border-l-2 border-dashed border-terracotta/35 z-0" />

            <div className="space-y-16 lg:space-y-24">
              {STORY_TIMELINE.map((event, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  className="paper-card p-10 lg:p-14 rounded-sm flex flex-col items-start gap-4 border border-charcoal/10 shadow-md transform hover:-rotate-0.5 transition-transform relative bg-white overflow-hidden"
                >
                  <div className="absolute left-6 md:left-8 top-0 bottom-0 w-[1px] bg-red-400/10 pointer-events-none" />
                  
                  {/* Physical stitch indicator on the thread */}
                  <div className="absolute left-[-29px] md:left-[-37px] top-12 w-4 h-4 rounded-full bg-paper border-2 border-terracotta flex items-center justify-center z-10 shadow-xs">
                    <motion.div 
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
                      className="w-1.5 h-1.5 rounded-full bg-terracotta" 
                    />
                  </div>
                  
                  {/* Paperclip skeuomorphic visual decoration */}
                  <div className="absolute top-4 right-10 w-6 h-12 border-2 border-sage/30 rounded-full opacity-60 transform rotate-12" />

                  <span className="font-sans font-medium text-xs tracking-widest text-terracotta uppercase mb-2 block bg-terracotta/5 px-2 py-1 rounded-sm">
                    {event.year}
                  </span>
                  <div>
                    <h3 className="font-serif font-light text-3xl lg:text-4xl text-charcoal mb-4">{event.title}</h3>
                    <p className="font-sans text-xl text-charcoal/70 font-light leading-relaxed">{event.description}</p>
                    {event.details && (
                      <p className="font-sans text-base text-charcoal/50 font-light leading-relaxed mt-6 pt-6 border-t border-charcoal/5">
                        {event.details}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. QUALIFIKATIONEN */}
      <section className="w-full py-20 md:py-32 px-6 lg:px-12 bg-paper relative border-t border-charcoal/5">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20 text-center flex flex-col items-center">
            <span className="font-handwritten text-2xl text-terracotta -rotate-3 inline-block mb-2">
              Fachliche Nachweise
            </span>
            <h2 className="font-serif font-light text-5xl lg:text-7xl tracking-tight text-charcoal mb-6">
              Qualifikationen.
            </h2>
            <p className="font-sans text-charcoal-light text-sm tracking-widest uppercase font-medium">
              Wissenschaftliche Grundlagen & Zertifizierungen
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-1.5 mb-16 border-b border-charcoal/10 pb-1 select-none">
            {[
              { id: 'all', label: 'Alle', icon: Award },
              { id: 'pedagogy', label: 'Pädagogik', icon: GraduationCap },
              { id: 'yoga', label: 'Yoga', icon: Heart },
              { id: 'experience', label: 'Praxis', icon: Briefcase },
            ].map((btn) => {
              const IconComp = btn.icon;
              const isActive = activeCategory === btn.id;
              return (
                <button
                  key={btn.id}
                  onClick={() => setActiveCategory(btn.id as any)}
                  className={`px-5 py-3 font-serif text-xs md:text-sm tracking-wider uppercase border-t border-x border-charcoal/10 transition-all duration-300 rounded-t-sm relative -mb-[1px] flex items-center gap-2 ${
                    isActive
                      ? 'bg-white text-charcoal font-bold border-b-white shadow-sm z-10 -translate-y-[2px]'
                      : 'bg-stone/20 text-charcoal/50 border-transparent hover:bg-stone/40 hover:text-charcoal'
                  }`}
                >
                  <IconComp className="w-3.5 h-3.5" />
                  {btn.label}
                </button>
              );
            })}
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredQualifications.map((item) => (
                <motion.div
                  layout
                  key={`${item.title}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="paper-card bg-white p-10 lg:p-12 flex flex-col justify-between group rounded-sm border border-charcoal/10 hover:shadow-lg transition-all duration-500 h-full relative"
                >
                  {/* Miniature index tab on catalog card */}
                  <div className="absolute top-0 left-6 -translate-y-1/2 bg-white px-3 py-0.5 rounded-t-sm border-t border-x border-charcoal/15 font-sans text-[9px] font-bold uppercase tracking-widest text-charcoal/40 group-hover:text-terracotta transition-colors">
                    ID-CATALOG // {item.category.toUpperCase()}
                  </div>

                  <div>
                    <div className="flex flex-col mb-8 pb-4 border-b border-charcoal/5 gap-1">
                      <span className="font-handwritten text-lg text-sage font-medium">
                        {item.category === 'pedagogy' ? 'Erziehungswissenschaft' : item.category === 'yoga' ? 'Hatha & Iyengar Yoga' : 'Schulpraxis & Beratung'}
                      </span>
                      <span className="font-sans text-xs font-bold text-charcoal/30 tracking-widest uppercase">
                        {item.period}
                      </span>
                    </div>
                    
                    <h3 className="font-serif font-light text-2xl lg:text-3xl tracking-tight text-charcoal leading-snug group-hover:text-terracotta transition-colors duration-500">
                      {item.title}
                    </h3>
                  </div>
                  
                  {item.description && (
                    <p className="text-charcoal/60 font-sans text-sm lg:text-base leading-relaxed mt-6 pt-6 border-t border-dashed border-charcoal/10">
                      {item.description}
                    </p>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 4. FORTBILDUNGEN */}
      <section className="w-full py-24 md:py-32 px-6 lg:px-12 bg-charcoal text-paper relative overflow-hidden journal-grid deckle-shadow my-12 mx-auto max-w-[98%] lg:max-w-[96%] rounded-[2rem] md:rounded-[2.5rem] lg:rounded-[4rem]">
        <div className="absolute inset-0 bg-charcoal/40 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20 text-center"
          >
            <span className="font-handwritten text-3xl text-sage inline-block -rotate-2 mb-4">
              Spezialisierungen
            </span>
            <h2 className="font-serif font-light text-5xl lg:text-7xl tracking-tight text-paper text-balance">Fortbildungen.</h2>
            <div className="w-16 h-[1px] bg-terracotta/40 mx-auto mt-8" />
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {FORTBILDUNGEN.map((fort, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                className="bg-paper/5 p-10 lg:p-12 rounded-[2rem] border border-paper/10 flex flex-col justify-between hover:border-paper/25 hover:bg-paper/10 transition-all relative transform hover:-rotate-0.5 duration-500"
              >
                {/* Vintage stamp or seal corner overlay */}
                <div className="absolute top-6 right-8 font-mono text-[9px] text-paper/30 select-none border border-paper/10 px-2 py-1 rounded-sm rotate-3 backdrop-blur-sm">
                  SEC. 0{i + 1}
                </div>

                <div>
                  <span className="font-sans text-xs font-bold uppercase tracking-widest text-terracotta block mb-4">
                    {fort.target}
                  </span>
                  <h3 className="font-serif font-light text-3xl lg:text-4xl tracking-tight text-paper mb-6 leading-tight group-hover:text-sage transition-colors duration-500 text-balance">
                    {fort.title}
                  </h3>
                  <p className="font-sans text-paper/60 text-lg leading-relaxed font-light">
                    {fort.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

