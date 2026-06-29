/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent, useEffect } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronRight, Activity, Calendar, Clock, Euro } from 'lucide-react';
import { Workshop } from '../types';
import { useCMS } from '../hooks/useCMS';
import { motion, AnimatePresence } from 'motion/react';
import textureImg from '../assets/images/workshop_texture_wood_1782516423225.jpg';
import SplitText from './SplitText';
import MagneticButton from './MagneticButton';

interface WorkshopsProps {
  onSelectWorkshopDirectly?: Workshop | null;
  onClearDirectSelection?: () => void;
}

export default function Workshops({ onSelectWorkshopDirectly, onClearDirectSelection }: WorkshopsProps) {
  const [selectedWorkshop, setSelectedWorkshop] = useState<Workshop | null>(onSelectWorkshopDirectly || null);
  const [bookingStatus, setBookingStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [bookingForm, setBookingForm] = useState({ name: '', email: '', comments: '', terms: false });
  const [activeAccordion, setActiveAccordion] = useState<'concept' | 'importance' | 'support' | 'flow'>('concept');
  const { workshops: WORKSHOPS, loading } = useCMS();

  useEffect(() => {
    if (onSelectWorkshopDirectly && selectedWorkshop?.id !== onSelectWorkshopDirectly.id) {
      setSelectedWorkshop(onSelectWorkshopDirectly);
    }
  }, [onSelectWorkshopDirectly]);

  if (loading || !WORKSHOPS) return <div className="min-h-screen flex items-center justify-center font-sans text-sm tracking-widest uppercase text-charcoal">Laden...</div>;

  const handleBackToList = () => {
    setSelectedWorkshop(null);
    if (onClearDirectSelection) {
      onClearDirectSelection();
    }
    setBookingStatus('idle');
  };

  const handleBookingSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!bookingForm.name || !bookingForm.email || !bookingForm.terms) return;
    setBookingStatus('submitting');
    setTimeout(() => {
      setBookingStatus('success');
    }, 1200);
  };

  return (
    <div className="w-full bg-paper min-h-screen pt-24 md:pt-32 pb-24 md:pb-32">
      <AnimatePresence mode="wait">
        {!selectedWorkshop ? (
          <motion.div
            key="list"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-7xl mx-auto px-6"
          >
            <div className="flex flex-col md:flex-row gap-12 lg:gap-16 mb-20 md:mb-32 items-end">
              <div className="w-full md:w-1/2">
                <span className="font-handwritten text-2xl text-terracotta mb-2 inline-block -rotate-3">
                  Kapitel II: Die Vertiefung
                </span>
                <div className="font-serif text-[12vw] sm:text-[10vw] lg:text-[9vw] text-charcoal tracking-tighter leading-none mb-8">
                  <SplitText text="Workshops." delay={0.1} />
                </div>
                <p className="text-charcoal/70 font-sans font-medium text-xl md:text-2xl leading-relaxed">
                  Verbindung von traditioneller Yogapraxis mit modernen wissenschaftlichen und pädagogischen Konzepten.
                </p>
              </div>
              <div className="w-full md:w-1/2">
                {/* Skeuomorphic Polaroid Frame for the workshop category texture */}
                <div className="polaroid-frame transform rotate-2 max-w-sm mx-auto md:mr-0 md:ml-auto w-full">
                  <div className="washi-tape-angled" />
                  <div className="w-full aspect-[4/3] rounded-sm bg-stone overflow-hidden border border-charcoal/5">
                     <img src={textureImg} alt="Soft wood texture" loading="lazy" className="w-full h-full object-cover grayscale opacity-85 mix-blend-multiply" />
                  </div>
                  <div className="mt-4 text-center">
                    <span className="font-handwritten text-xl text-charcoal/60">
                      Fig. 2: Werkstatt-Atmosphäre
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col border-t border-charcoal/10">
              {WORKSHOPS.map((workshop, i) => (
                <motion.div
                  key={workshop.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setSelectedWorkshop(workshop)}
                  className="group cursor-pointer py-12 md:py-16 flex flex-col md:flex-row md:items-start gap-8 border-b border-charcoal/10 hover:bg-stone/50 transition-colors duration-500 -mx-6 px-6 lg:-mx-12 lg:px-12"
                >
                  <div className="w-full md:w-1/3 flex flex-col gap-4">
                    <span className="font-sans text-sm font-semibold uppercase tracking-widest text-charcoal-light">
                      {workshop.theme}
                    </span>
                    <span className="font-sans text-lg font-medium text-charcoal/40">{workshop.date}</span>
                    <span className="font-sans text-lg font-medium text-charcoal/40">{workshop.price}</span>
                  </div>
                  
                  <div className="w-full md:w-2/3">
                    <h3 className="font-serif text-4xl lg:text-5xl tracking-tight text-charcoal mb-6 group-hover:text-terracotta transition-colors duration-500">
                      {workshop.title}
                    </h3>
                    <p className="font-sans text-xl text-charcoal/70 font-medium leading-relaxed mb-8">
                      {workshop.shortDescription}
                    </p>
                    <button className="font-sans text-lg font-medium text-charcoal-light flex items-center gap-2 group-hover:text-charcoal transition-colors">
                      Mehr erfahren <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="detail"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-7xl mx-auto px-6"
          >
            <button
              onClick={handleBackToList}
              className="group flex items-center gap-3 font-sans text-lg font-medium text-charcoal-light hover:text-charcoal transition-colors mb-16"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" /> Zurück
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
              <div className="lg:col-span-7 space-y-16">
                <div className="space-y-6">
                  <div className="flex flex-wrap gap-4">
                    <span className="font-sans text-sm font-semibold uppercase tracking-widest text-charcoal-light">
                      {selectedWorkshop.theme}
                    </span>
                  </div>
                  <h1 className="font-serif font-light text-5xl md:text-7xl tracking-tight text-charcoal leading-[1.1]">
                    {selectedWorkshop.title}
                  </h1>
                  <p className="font-sans text-2xl lg:text-3xl text-charcoal/70 font-medium leading-relaxed pt-4">
                    {selectedWorkshop.description}
                  </p>
                </div>

                <div className="border-t border-b border-charcoal/10 py-8 grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div className="space-y-2">
                      <span className="font-sans text-sm font-semibold uppercase tracking-widest text-charcoal-light">Datum</span>
                      <div className="font-sans text-lg font-medium text-charcoal">{selectedWorkshop.date}</div>
                    </div>
                    <div className="space-y-2">
                      <span className="font-sans text-sm font-semibold uppercase tracking-widest text-charcoal-light">Zeit</span>
                      <div className="font-sans text-lg font-medium text-charcoal">{selectedWorkshop.time}</div>
                    </div>
                    <div className="space-y-3">
                      <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-sage">Preis</span>
                      <div className="font-sans text-xl font-medium text-charcoal">{selectedWorkshop.price}</div>
                    </div>
                    <div className="space-y-3">
                      <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-sage">Status</span>
                      <div className="font-sans text-xl font-medium text-charcoal">Freie Plätze</div>
                    </div>
                </div>

                <div className="space-y-6">
                  <h3 className="font-serif text-3xl lg:text-4xl tracking-tight text-charcoal mb-10">
                    Wissenschaftlicher Hintergrund
                  </h3>
                  {[
                    { id: 'concept', title: 'Hintergrundwissen', content: selectedWorkshop.backgroundTheory },
                    { id: 'importance', title: 'Pädagogische Relevanz', content: selectedWorkshop.pedagogicalImportance },
                    { id: 'flow', title: 'Detaillierter Ablauf', content: selectedWorkshop.workshopFlow }
                  ].map((acc) => (
                    <div key={acc.id} className="border border-charcoal/5 rounded-[2rem] bg-stone/20 overflow-hidden">
                      <button
                        onClick={() => setActiveAccordion(acc.id as any)}
                        className="w-full px-8 py-6 flex justify-between items-center group focus:outline-none"
                      >
                        <span className="font-serif text-2xl text-charcoal group-hover:text-terracotta transition-colors">{acc.title}</span>
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${activeAccordion === acc.id ? 'bg-terracotta/10 rotate-90 text-terracotta' : 'bg-transparent text-charcoal/30 group-hover:bg-charcoal/5 group-hover:text-charcoal'}`}>
                           <ChevronRight className="w-5 h-5" />
                        </div>
                      </button>
                      <AnimatePresence>
                        {activeAccordion === acc.id && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="px-8 pb-8 font-sans text-lg lg:text-xl text-charcoal/70 font-medium leading-relaxed">
                              {Array.isArray(acc.content) ? (
                                <ul className="space-y-6">
                                  {acc.content.map((step, idx) => (
                                    <li key={idx} className="flex items-start gap-5">
                                      <span className="font-sans font-bold text-xs uppercase tracking-widest text-terracotta mt-1.5 shrink-0">0{idx + 1}</span> 
                                      <span className="text-charcoal/80">{step}</span>
                                    </li>
                                  ))}
                                </ul>
                              ) : (
                                <p className="text-charcoal/80">{acc.content}</p>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div 
                  className="sticky top-32 paper-card p-6 sm:p-10 lg:p-14 rounded-sm border border-charcoal/10 shadow-xl relative transform rotate-[-0.5deg]"
                  data-cursor-text="Buchungszettel"
                >
                  {/* Translucent angled washi tape decoration */}
                  <div className="washi-tape-angled opacity-90" />

                  <div className="mb-12 border-b border-charcoal/10 pb-4">
                    <span className="font-handwritten text-xl text-terracotta rotate-2 block mb-2">* Anmeldung & Platzreservierung</span>
                    <h3 className="font-serif text-3xl lg:text-4xl text-charcoal mb-2">Dein Ticket</h3>
                    <p className="font-sans text-sm text-charcoal/50 font-medium">Sichere dir einen Platz für diesen Intensivtag.</p>
                  </div>

                  <AnimatePresence mode="wait">
                    {bookingStatus === 'success' ? (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center space-y-6 py-10 flex flex-col items-center"
                      >
                        <div className="w-20 h-20 rounded-full bg-sage/20 flex items-center justify-center mb-4">
                           <CheckCircle2 className="w-10 h-10 text-sage" strokeWidth={2} />
                        </div>
                        <h4 className="font-serif text-3xl text-charcoal">Eintrag erfolgreich!</h4>
                        <p className="font-sans text-lg text-charcoal/70 font-medium">
                          Wir haben eine Bestätigungs-E-Mail mit den Kontodaten an dich gesendet.
                        </p>
                        <button
                          onClick={() => setBookingStatus('idle')}
                          className="mt-8 bg-charcoal text-paper px-8 py-4 rounded-full font-sans text-sm font-bold uppercase tracking-widest hover:bg-terracotta transition-colors shadow-md"
                        >
                          Weitere Anmeldung
                        </button>
                      </motion.div>
                    ) : (
                      <motion.form
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onSubmit={handleBookingSubmit}
                        className="space-y-6"
                      >
                        <div>
                          <label className="block font-sans font-bold text-[10px] uppercase tracking-widest text-charcoal/50 mb-3 ml-2">Vollständiger Name *</label>
                          <input
                            type="text"
                            required
                            value={bookingForm.name}
                            onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                            className="w-full bg-[#FCFBF9] rounded-sm border border-charcoal/15 px-4 py-3 text-sm focus:outline-none focus:border-sage focus:ring-1 focus:ring-sage/20 transition-all shadow-xs"
                          />
                        </div>
                        <div>
                          <label className="block font-sans font-bold text-[10px] uppercase tracking-widest text-charcoal/50 mb-3 ml-2">E-Mail-Adresse *</label>
                          <input
                            type="email"
                            required
                            value={bookingForm.email}
                            onChange={(e) => setBookingForm({ ...bookingForm, email: e.target.value })}
                            className="w-full bg-[#FCFBF9] rounded-sm border border-charcoal/15 px-4 py-3 text-sm focus:outline-none focus:border-sage focus:ring-1 focus:ring-sage/20 transition-all shadow-xs"
                          />
                        </div>
                        <div>
                          <label className="block font-sans font-bold text-[10px] uppercase tracking-widest text-charcoal/50 mb-3 ml-2">Vorkenntnisse (Optional)</label>
                          <textarea
                            rows={3}
                            value={bookingForm.comments}
                            onChange={(e) => setBookingForm({ ...bookingForm, comments: e.target.value })}
                            className="w-full bg-[#FCFBF9] rounded-sm border border-charcoal/15 px-4 py-3 text-sm focus:outline-none focus:border-sage focus:ring-1 focus:ring-sage/20 transition-all shadow-xs resize-none"
                          />
                        </div>
                        <div className="flex items-start gap-4 pt-6 pl-2">
                          <input
                            type="checkbox"
                            required
                            checked={bookingForm.terms}
                            onChange={(e) => setBookingForm({ ...bookingForm, terms: e.target.checked })}
                            className="mt-1.5 w-4 h-4 accent-sage shrink-0"
                          />
                          <label className="font-sans text-sm text-charcoal/70 font-medium leading-relaxed">
                            Ich stimme der Datenschutzerklärung zu und melde mich verbindlich an. *
                          </label>
                        </div>
                        <MagneticButton
                          type="submit"
                          disabled={bookingStatus === 'submitting'}
                          className="w-full mt-6 bg-charcoal text-paper font-sans text-xs font-bold uppercase tracking-widest px-8 py-5 rounded-full hover:bg-terracotta transition-colors disabled:opacity-50 shadow-md flex justify-center"
                          strength={20}
                        >
                          <span className="pointer-events-none">
                            {bookingStatus === 'submitting' ? 'Wird Gesendet...' : 'Verbindlich Anmelden'}
                          </span>
                        </MagneticButton>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
