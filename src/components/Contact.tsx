/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { Phone, Mail, MapPin, CheckCircle2, ArrowLeft, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import SplitText from './SplitText';
import MagneticButton from './MagneticButton';

export default function Contact() {
  const [step, setStep] = useState<1 | 2 | 3 | 'success'>(1);
  const [form, setForm] = useState({
    interest: 'Wochenkurse (Warteliste)',
    focus: 'Stressregulation & Vagusnerv',
    name: '',
    email: '',
    phone: '',
    message: '',
    newsletter: false,
    consent: false,
  });

  const handleNextStep = () => {
    if (step === 1 && form.interest) setStep(2);
    else if (step === 2 && form.focus) setStep(3);
  };

  const handlePrevStep = () => {
    if (step === 2) setStep(1);
    else if (step === 3) setStep(2);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.consent) return;
    setStep('success');
  };

  return (
    <div className="w-full bg-paper min-h-screen pt-24 md:pt-32 pb-24 md:pb-32">
      <section className="max-w-7xl mx-auto px-6 mb-16 md:mb-24 lg:mb-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <span className="font-sans font-bold text-xs uppercase tracking-widest text-terracotta flex items-center gap-3 mb-8">
            <Mail className="w-4 h-4" /> Kontakt
          </span>
          <div className="font-serif font-light text-[12vw] sm:text-[8vw] lg:text-[7vw] tracking-tighter leading-[0.85] text-charcoal mb-8 text-balance">
            <SplitText text="Lass uns" delay={0.1} />
            <SplitText text="Sprechen." className="italic text-sage" delay={0.3} />
          </div>
        </motion.div>
      </section>

      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Left Column: Form Wizard */}
        <div className="lg:col-span-7 relative">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.5 }}
                className="paper-card p-8 md:p-14 lg:p-16 rounded-sm border border-charcoal/10 shadow-lg relative transform rotate-[-0.5deg]"
                data-cursor-text="Briefbogen I"
              >
                {/* Skeuomorphic Postal Stamp visual */}
                <div className="absolute top-4 right-8 w-14 h-16 bg-gradient-to-tr from-[#FCFBF9] to-stone border-2 border-dashed border-charcoal/20 flex flex-col items-center justify-center rounded-sm rotate-6 shadow-sm">
                  <div className="w-10 h-10 rounded-full border border-charcoal/10 bg-white/40 flex items-center justify-center text-[10px] font-serif italic text-charcoal/40">
                    2026
                  </div>
                  <span className="text-[8px] font-sans font-bold text-charcoal/40 tracking-wider">CALM</span>
                </div>

                <div className="mb-12">
                  <span className="font-sans font-bold text-xs uppercase tracking-widest text-sage block mb-4">Schritt 01 / 03</span>
                  <h3 className="font-serif text-3xl lg:text-4xl text-charcoal mb-4">Wofür interessierst du dich?</h3>
                  <p className="font-sans text-charcoal/60 font-medium text-lg">Bitte wähle dein primäres Anliegen.</p>
                </div>
                
                <div className="space-y-4 mb-12">
                  {[
                    'Wochenkurse (Warteliste / Trimester-Platz)',
                    'Präventionskurse ab Januar 2027',
                    'Fachfortbildungen für pädagogische Fachkräfte',
                    'Themenspezifische Workshops',
                    'Allgemeines Anliegen',
                  ].map((option) => (
                    <button
                      key={option}
                      onClick={() => setForm({ ...form, interest: option })}
                      className={`w-full text-left px-6 py-4 rounded-sm font-sans text-sm transition-all duration-300 border focus:outline-none ${
                        form.interest === option
                          ? 'border-sage bg-sage/10 text-charcoal shadow-xs'
                          : 'border-charcoal/10 hover:border-charcoal/30 text-charcoal-light bg-[#FCFBF9] hover:shadow-xs'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
                <button
                  onClick={handleNextStep}
                  className="w-fit ml-auto flex items-center gap-3 font-sans font-bold text-xs uppercase tracking-widest text-charcoal hover:text-terracotta transition-colors bg-white px-6 py-3 rounded-full shadow-sm"
                >
                  Weiter <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.5 }}
                className="paper-card p-8 md:p-14 lg:p-16 rounded-sm border border-charcoal/10 shadow-lg relative transform rotate-[0.5deg]"
                data-cursor-text="Briefbogen II"
              >
                {/* Skeuomorphic Postal Stamp visual */}
                <div className="absolute top-4 right-8 w-14 h-16 bg-gradient-to-tr from-[#FCFBF9] to-stone border-2 border-dashed border-charcoal/20 flex flex-col items-center justify-center rounded-sm rotate-[-4deg] shadow-sm">
                  <div className="w-10 h-10 rounded-full border border-charcoal/10 bg-white/40 flex items-center justify-center text-[10px] font-serif italic text-charcoal/40">
                    2026
                  </div>
                  <span className="text-[8px] font-sans font-bold text-charcoal/40 tracking-wider">YOGA</span>
                </div>

                <div className="mb-12">
                  <span className="font-sans font-bold text-xs uppercase tracking-widest text-sage block mb-4">Schritt 02 / 03</span>
                  <h3 className="font-serif text-3xl lg:text-4xl text-charcoal mb-4">Was ist dein Fokus?</h3>
                  <p className="font-sans text-charcoal/60 font-medium text-lg">Unsere Arbeit basiert auf Salutogenese und Stressbewältigung.</p>
                </div>
                
                <div className="space-y-4 mb-12">
                  {[
                    'Stressregulation & Vagusnerv',
                    'Resilienz im Berufsalltag',
                    'Anatomisch heilsame Iyengar-Praxis',
                    'Kinderyoga & Pädagogik',
                    'Ganzheitliche Salutogenese',
                  ].map((focus) => (
                    <button
                      key={focus}
                      onClick={() => setForm({ ...form, focus })}
                      className={`w-full text-left px-6 py-4 rounded-sm font-sans text-sm transition-all duration-300 border focus:outline-none ${
                        form.focus === focus
                          ? 'border-sage bg-sage/10 text-charcoal shadow-xs'
                          : 'border-charcoal/10 hover:border-charcoal/30 text-charcoal-light bg-[#FCFBF9] hover:shadow-xs'
                      }`}
                    >
                      {focus}
                    </button>
                  ))}
                </div>
                <div className="flex justify-between">
                  <button
                    onClick={handlePrevStep}
                    className="flex items-center gap-3 font-sans font-bold text-xs uppercase tracking-widest text-charcoal/60 hover:text-charcoal transition-colors px-6 py-3"
                  >
                    <ArrowLeft className="w-4 h-4" /> Zurück
                  </button>
                  <button
                    onClick={handleNextStep}
                    className="flex items-center gap-3 font-sans font-bold text-xs uppercase tracking-widest text-charcoal hover:text-terracotta transition-colors bg-white px-6 py-3 rounded-full shadow-sm"
                  >
                    Weiter <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.5 }}
                className="paper-card p-8 md:p-14 lg:p-16 rounded-sm border border-charcoal/10 shadow-lg relative transform rotate-[-0.5deg]"
                data-cursor-text="Briefbogen III"
              >
                {/* Skeuomorphic Postal Stamp visual */}
                <div className="absolute top-4 right-8 w-14 h-16 bg-gradient-to-tr from-[#FCFBF9] to-stone border-2 border-dashed border-charcoal/20 flex flex-col items-center justify-center rounded-sm rotate-2 shadow-sm">
                  <div className="w-10 h-10 rounded-full border border-charcoal/10 bg-white/40 flex items-center justify-center text-[10px] font-serif italic text-charcoal/40">
                    2026
                  </div>
                  <span className="text-[8px] font-sans font-bold text-charcoal/40 tracking-wider">NINA</span>
                </div>

                <div className="mb-12">
                  <span className="font-sans font-bold text-xs uppercase tracking-widest text-sage block mb-4">Schritt 03 / 03</span>
                  <h3 className="font-serif text-3xl lg:text-4xl text-charcoal mb-4">Deine Daten</h3>
                  <p className="font-sans text-charcoal/60 font-medium text-lg">Lass uns in Kontakt treten.</p>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-6 mb-12">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-sans font-bold text-[10px] uppercase tracking-widest text-charcoal/50 mb-3 ml-2">Name *</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full bg-[#FCFBF9] rounded-sm border border-charcoal/15 px-4 py-3 text-sm focus:outline-none focus:border-sage focus:ring-1 focus:ring-sage/20 transition-all shadow-xs"
                      />
                    </div>
                    <div>
                      <label className="block font-sans font-bold text-[10px] uppercase tracking-widest text-charcoal/50 mb-3 ml-2">E-Mail *</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full bg-[#FCFBF9] rounded-sm border border-charcoal/15 px-4 py-3 text-sm focus:outline-none focus:border-sage focus:ring-1 focus:ring-sage/20 transition-all shadow-xs"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-sans font-bold text-[10px] uppercase tracking-widest text-charcoal/50 mb-3 ml-2">Nachricht (Optional)</label>
                    <textarea
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full bg-[#FCFBF9] rounded-sm border border-charcoal/15 px-4 py-3 text-sm focus:outline-none focus:border-sage focus:ring-1 focus:ring-sage/20 transition-all shadow-xs resize-none"
                    />
                  </div>
                  <div className="flex items-start gap-4 pt-6 pl-2">
                    <input
                      type="checkbox"
                      required
                      checked={form.consent}
                      onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                      className="mt-1.5 w-4 h-4 accent-sage shrink-0"
                    />
                    <label className="font-sans text-sm text-charcoal/70 font-medium leading-relaxed">
                      Ich willige in die Verarbeitung meiner Daten gemäß der Datenschutzerklärung ein. *
                    </label>
                  </div>
                  <div className="flex justify-between pt-12">
                    <button
                      type="button"
                      onClick={handlePrevStep}
                      className="flex items-center gap-3 font-sans font-bold text-xs uppercase tracking-widest text-charcoal/60 hover:text-charcoal transition-colors px-6 py-3"
                    >
                      <ArrowLeft className="w-4 h-4" /> Zurück
                    </button>
                    <MagneticButton
                      type="submit"
                      className="flex items-center gap-3 font-sans font-bold text-xs uppercase tracking-widest text-paper bg-terracotta hover:bg-terracotta/90 transition-colors px-8 py-4 rounded-full shadow-md"
                      strength={20}
                    >
                      <span className="pointer-events-none">Anfrage Senden</span>
                    </MagneticButton>
                  </div>
                </form>
              </motion.div>
            )}

            {step === 'success' && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-charcoal text-paper rounded-sm border-2 border-dashed border-paper/25 shadow-2xl relative p-10 md:p-16 lg:p-24 text-center flex flex-col items-center justify-center min-h-[500px]"
                data-cursor-text="Zugestellt"
              >
                {/* Washi tape visual on dark card */}
                <div className="washi-tape-top opacity-50" />
                
                <div className="w-24 h-24 rounded-full bg-sage/20 flex items-center justify-center mb-8">
                  <CheckCircle2 className="w-12 h-12 text-sage" strokeWidth={2} />
                </div>
                <h3 className="font-serif text-4xl lg:text-5xl mb-6">Brief zugestellt.</h3>
                <p className="font-sans text-lg text-paper/70 font-medium leading-relaxed max-w-md mx-auto mb-12">
                  Deine Nachricht ist gut angekommen. Ich werde mich in Kürze persönlich bei dir melden.
                </p>
                <button
                  onClick={() => {
                    setStep(1);
                    setForm({ ...form, name: '', email: '', message: '', consent: false });
                  }}
                  className="bg-paper text-charcoal px-8 py-4 rounded-full font-sans text-sm font-bold uppercase tracking-widest hover:bg-terracotta hover:text-paper transition-all hover:scale-105 duration-300"
                >
                  Neuer Brief schreiben
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Column: Contact Info */}
        <div className="lg:col-span-5 space-y-10 lg:pl-12 lg:pt-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-12"
          >
            <div>
              <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-charcoal/40 mb-6 border-b border-charcoal/10 pb-4">Direkter Kontakt</h4>
              <div className="space-y-6">
                <div className="flex gap-5 items-start">
                  <div className="w-10 h-10 rounded-full bg-terracotta/10 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-terracotta" />
                  </div>
                  <div>
                    <a href="tel:+492151123456" className="font-sans text-lg text-charcoal font-medium hover:text-terracotta transition-colors block mb-1">
                      +49 (0) 2151 123456
                    </a>
                    <span className="font-sans font-bold text-[10px] uppercase tracking-widest text-charcoal/40">Mo - Fr | 09:00 - 12:00</span>
                  </div>
                </div>
                <div className="flex gap-5 items-start">
                  <div className="w-10 h-10 rounded-full bg-terracotta/10 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-terracotta" />
                  </div>
                  <div>
                    <a href="mailto:nina.rodenjohann@yoga-bei-nina.de" className="font-sans text-lg text-charcoal font-medium hover:text-terracotta transition-colors block mb-1">
                      nina.rodenjohann@yoga-bei-nina.de
                    </a>
                    <span className="font-sans font-bold text-[10px] uppercase tracking-widest text-charcoal/40">Persönliche Antwort</span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-charcoal/40 mb-6 border-b border-charcoal/10 pb-4">Orte</h4>
              <div className="flex gap-5 items-start">
                <div className="w-10 h-10 rounded-full bg-sage/20 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-sage" />
                </div>
                <div className="font-sans text-base text-charcoal/70 font-medium leading-relaxed">
                  <p className="font-bold text-charcoal text-lg mb-1">Achtsamkeitszentrum Süd</p>
                  <p>Kölner Straße 184<br />47805 Krefeld</p>
                  <p className="mt-4 text-sm italic text-charcoal/50">Sowie kooperierende Kitas in der Region.</p>
                </div>
              </div>
            </div>

            <div className="bg-sage/10 p-10 rounded-[2rem] mt-12 border border-sage/20">
              <h4 className="font-serif text-2xl text-charcoal mb-4">Salutogenetischer Ansatz</h4>
              <p className="font-sans text-base font-medium text-charcoal/70 leading-relaxed">
                In meinen Angeboten gibt es keinen Wettbewerb und keinen Leistungszwang – dein Nervensystem darf sich erholen. Das ist der Raum, in dem echte Entwicklung stattfindet.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
