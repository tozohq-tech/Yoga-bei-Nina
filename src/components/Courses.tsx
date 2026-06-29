/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Calendar, Users, MapPin, AlertCircle, Sparkles, ClipboardList, Calculator, Euro, Percent, CheckCircle } from 'lucide-react';
import { AppView } from '../types';
import { useCMS } from '../hooks/useCMS';
import { motion, AnimatePresence } from 'motion/react';
import SplitText from './SplitText';
import MagneticButton from './MagneticButton';

interface InsurancePolicy {
  name: string;
  reimbursementPercentage: number; // 0 to 1
  capPerCourse: number;
  coursesPerYear: number;
  specialRules: string[];
}

const INSURANCES: Record<string, InsurancePolicy> = {
  tk: {
    name: 'Techniker Krankenkasse (TK)',
    reimbursementPercentage: 0.8,
    capPerCourse: 75,
    coursesPerYear: 2,
    specialRules: [
      'Erstattet 80% der Kursgebühr für zertifizierte Präventionskurse.',
      'Maximaler Zuschuss beträgt 75 € pro Kurs.',
      'Bis zu 2 Kurse pro Kalenderjahr förderfähig.',
      'Für Studierende, Empfänger von Bürgergeld oder Azubis oft bis zu 100% Erstattung.'
    ]
  },
  barmer: {
    name: 'Barmer',
    reimbursementPercentage: 1.0,
    capPerCourse: 75,
    coursesPerYear: 2,
    specialRules: [
      'Erstattet bis zu 100% der Kursgebühr für zertifizierte Präventionskurse.',
      'Maximaler Zuschuss beträgt 75 € pro Kurs.',
      'Bis zu 2 Kurse pro Kalenderjahr förderfähig.',
      'Keine Zuzahlung für Jugendliche unter 18 Jahren.'
    ]
  },
  aok: {
    name: 'AOK Rheinland/Hamburg',
    reimbursementPercentage: 0.8,
    capPerCourse: 150,
    coursesPerYear: 2,
    specialRules: [
      'Erstattet 80% der Kursgebühr für externe zertifizierte Präventionskurse.',
      'Maximaler Zuschuss beträgt bis zu 150 € pro Kurs.',
      'Bis zu 2 Kurse pro Kalenderjahr förderfähig.'
    ]
  },
  dak: {
    name: 'DAK Gesundheit',
    reimbursementPercentage: 0.8,
    capPerCourse: 75,
    coursesPerYear: 2,
    specialRules: [
      'Erstattet 80% der Kursgebühr für zertifizierte Präventionskurse.',
      'Maximaler Zuschuss beträgt 75 € pro Kurs (Ausnahme: Jugendliche erhalten bis zu 100%).',
      'Bis zu 2 Kurse pro Kalenderjahr förderfähig.'
    ]
  },
  ikk: {
    name: 'IKK classic',
    reimbursementPercentage: 1.0,
    capPerCourse: 90,
    coursesPerYear: 2,
    specialRules: [
      'Erstattet bis zu 100% der Kursgebühr für zertifizierte Präventionskurse.',
      'Maximaler Zuschuss beträgt 90 € pro Kurs.',
      'Bis zu 2 Kurse pro Kalenderjahr förderfähig.',
      'Sehr familienfreundliche Bonusprogramme.'
    ]
  },
  other: {
    name: 'Andere gesetzliche Kasse',
    reimbursementPercentage: 0.8,
    capPerCourse: 80,
    coursesPerYear: 2,
    specialRules: [
      'Die meisten gesetzlichen Krankenkassen erstatten mindestens 80% der Kursgebühr.',
      'Der durchschnittliche Deckel liegt bei 75 € bis 120 € pro Präventionskurs.',
      'Erfrage die genauen Konditionen direkt bei deiner Krankenkasse unter Verweis auf § 20 SGB V.'
    ]
  }
};

interface CoursesProps {
  onViewChange: (view: AppView) => void;
}

export default function Courses({ onViewChange }: CoursesProps) {
  const [selectedKasse, setSelectedKasse] = useState<string>('tk');
  const [courseFee, setCourseFee] = useState<number>(130);
  const [activeDay, setActiveDay] = useState<'Dienstag' | 'Mittwoch' | 'Donnerstag' | 'Freitag'>('Dienstag');
  const { courses: COURSES, loading } = useCMS();

  if (loading || !COURSES) return <div className="min-h-screen flex items-center justify-center font-sans text-sm tracking-widest uppercase text-charcoal">Laden...</div>;

  const policy = INSURANCES[selectedKasse] || INSURANCES.other;
  const calculatedReimbursement = Math.min(courseFee * policy.reimbursementPercentage, policy.capPerCourse);
  const remainingContribution = Math.max(0, courseFee - calculatedReimbursement);
  const yearlySavings = calculatedReimbursement * policy.coursesPerYear;

  const days: ('Dienstag' | 'Mittwoch' | 'Donnerstag' | 'Freitag')[] = [
    'Dienstag',
    'Mittwoch',
    'Donnerstag',
    'Freitag',
  ];

  const dayTabColors: Record<string, { bg: string; activeBg: string }> = {
    Dienstag: { bg: 'bg-sage/15 text-charcoal/80', activeBg: 'bg-sage text-paper' },
    Mittwoch: { bg: 'bg-terracotta/15 text-charcoal/80', activeBg: 'bg-terracotta text-paper' },
    Donnerstag: { bg: 'bg-olive/15 text-charcoal/80', activeBg: 'bg-olive text-paper' },
    Freitag: { bg: 'bg-sand/30 text-charcoal/80', activeBg: 'bg-sand text-charcoal' },
  };

  return (
    <div className="w-full bg-paper min-h-screen pt-24 md:pt-32 pb-24 md:pb-32">
      {/* 1. HERO SECTION */}
      <section className="max-w-7xl mx-auto px-6 mb-20 md:mb-32 flex flex-col lg:flex-row justify-between items-start gap-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="w-full lg:w-1/2"
        >
          <span className="font-handwritten text-2xl text-terracotta mb-2 inline-block -rotate-3">
            Kapitel III: Die Praxis
          </span>
          <div className="font-serif font-light text-[12vw] sm:text-[8vw] lg:text-[7vw] tracking-tighter leading-[0.85] text-charcoal mb-8 text-balance">
            <SplitText text="Kurse &" delay={0.1} />
            <SplitText text="Belegung." className="italic text-sage" delay={0.3} />
          </div>
          <p className="text-charcoal/70 font-sans text-xl lg:text-2xl font-medium leading-relaxed max-w-lg">
            Pädagogisch wertvolle, anatomisch präzise Begleitung im Sinne des Iyengar-Yogas, unterrichtet in kleinen, geschlossenen Gruppen.
          </p>
        </motion.div>
        
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-1/2 lg:mt-24"
          >
          <div className="paper-card rounded-sm p-10 flex items-start gap-6 border border-charcoal/10 shadow-md transform rotate-1">
            {/* Washi tape decoration */}
            <div className="washi-tape-top" />
            <div className="w-12 h-12 rounded-full bg-paper flex items-center justify-center text-terracotta shrink-0 shadow-sm border border-charcoal/5">
               <AlertCircle className="w-5 h-5" />
            </div>
            <div>
              <span className="font-sans text-xs font-bold uppercase tracking-widest text-charcoal block mb-3">Ausgebucht</span>
              <p className="text-charcoal/70 font-sans text-lg font-medium leading-relaxed">
                Alle aktuellen Kurse im laufenden Trimester sind belegt. Du kannst dich völlig unverbindlich auf die <span className="text-terracotta italic">Warteliste</span> setzen lassen.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 2. WEEKLY SCHEDULE BINDER (Skeuomorphic Folder Tabs selection) */}
      <section className="max-w-4xl mx-auto px-6 mb-20 md:mb-32 relative z-20 pt-8">
        {/* Binder Header Annotation */}
        <div className="text-center mb-12">
          <span className="font-handwritten text-2xl text-terracotta -rotate-2 inline-block">
            * Blättere durch den aktuellen Stundenplan:
          </span>
        </div>

        {/* Notebook Binder Wrapper */}
        <div className="relative deckle-shadow rounded-sm bg-[#FCFBF9] border border-charcoal/10 overflow-visible">
          
          {/* Top Folder/Book Divider Tabs */}
          <div className="absolute top-[-34px] left-4 right-4 flex gap-1 z-0 overflow-x-auto select-none scrollbar-none">
            {days.map((day) => {
              const isActive = activeDay === day;
              const colors = dayTabColors[day];
              return (
                <button
                  key={day}
                  onClick={() => setActiveDay(day)}
                  data-cursor-text={`Blättere zu ${day}`}
                  className={`px-5 py-2 rounded-t-md font-serif text-xs md:text-sm tracking-wider uppercase border-t border-x border-charcoal/10 transition-all duration-300 relative shrink-0 ${
                    isActive 
                      ? `${colors.activeBg} font-bold shadow-md z-20 -translate-y-[2px] h-[36px]` 
                      : `${colors.bg} hover:bg-stone/50 hover:text-charcoal hover:-translate-y-[1px] h-[32px] mt-[4px]`
                  }`}
                  style={{
                    boxShadow: isActive ? '0 -4px 10px rgba(42, 42, 40, 0.04)' : 'none',
                  }}
                >
                  {day}
                </button>
              );
            })}
          </div>

          {/* Lined binder page sheet */}
          <div className="p-8 md:p-12 relative z-10 min-h-[400px] border-t border-charcoal/5">
            {/* Lined paper visual background */}
            <div className="absolute inset-0 z-0 opacity-10 journal-grid pointer-events-none rounded-sm" />
            <div className="absolute left-6 md:left-10 top-0 bottom-0 w-[1px] bg-red-400/15 pointer-events-none" /> {/* Notebook red margin line */}

            {/* Notebook coil rings at the very top (Skeuomorphic touches!) */}
            <div className="absolute top-0 left-12 right-12 -translate-y-1/2 flex justify-between px-4 pointer-events-none z-30 select-none">
              {[...Array(6)].map((_, idx) => (
                <div key={idx} className="w-3 h-6 bg-gradient-to-b from-stone via-paper to-stone rounded-full border border-charcoal/20 shadow-sm" />
              ))}
            </div>

            <div className="relative z-10 pl-4 md:pl-8 pt-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDay}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 8 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-8"
                >
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-baseline border-b border-charcoal/10 pb-4 mb-8">
                    <h3 className="font-serif text-3xl md:text-4xl text-charcoal">
                      Stundenplan am <span className="italic text-sage">{activeDay}</span>
                    </h3>
                    <span className="font-handwritten text-xl text-charcoal/40 select-none mt-2 sm:mt-0">
                      Fig. {days.indexOf(activeDay) + 3}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {COURSES.filter((c) => c.day === activeDay).map((course) => (
                      <div
                        key={course.id}
                        className="bg-white p-6 rounded-sm border border-charcoal/10 shadow-sm hover:shadow-md transition-all duration-300 relative group"
                        data-cursor-text="Ausgebucht"
                      >
                        {/* Tape on top left corner */}
                        <div className="absolute -top-2 left-4 transform rotate-[-3deg] w-10 h-4 bg-sage/20 border-x border-dashed border-charcoal/10 z-10" />

                        <div className="flex justify-between items-start mb-4">
                          <span className="font-sans text-[9px] font-bold uppercase tracking-widest text-terracotta bg-terracotta/10 px-2 py-1 rounded-sm">
                            Ausgebucht
                          </span>
                          <span className="font-sans font-medium text-xs text-charcoal/50 tabular-nums bg-paper px-2 py-0.5 rounded-sm shadow-sm border border-charcoal/5">
                            {course.time}
                          </span>
                        </div>

                        <h4 className="font-serif text-xl md:text-2xl text-charcoal mb-2 leading-tight group-hover:text-terracotta transition-colors">
                          {course.name}
                        </h4>
                        <span className="text-xs text-charcoal/60 font-sans block mb-6 font-medium">
                          {course.audience}
                        </span>
                        
                        <div className="flex items-center gap-2 font-sans text-[10px] font-bold uppercase tracking-widest text-charcoal/50 border-t border-charcoal/5 pt-4 mt-auto">
                          <MapPin className="w-3 h-3 shrink-0 text-sage" /> 
                          <span className="truncate">{course.location}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                </motion.div>
              </AnimatePresence>
            </div>

          </div>

        </div>
      </section>

      {/* 3. PREVENTION COURSES PREVIEW */}
      <section className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="bg-charcoal text-paper rounded-[2.5rem] md:rounded-[3rem] lg:rounded-[4rem] p-8 sm:p-10 md:p-16 lg:p-24 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center shadow-xl"
        >
          <div className="space-y-8">
            <span className="font-sans font-bold text-xs uppercase tracking-widest text-sage flex items-center gap-3">
              <Sparkles className="w-4 h-4" /> Zertifizierte Prävention
            </span>
            <h3 className="font-serif text-4xl lg:text-5xl text-paper leading-tight text-balance">
              Präventionskurse ab Januar <span className="italic text-terracotta">2027</span>
            </h3>
            <p className="font-sans text-paper/70 text-lg lg:text-xl font-medium leading-relaxed">
              In Vorbereitung auf die § 20 SGB V Zertifizierung. Gesetzliche Krankenkassen erstatten voraussichtlich <span className="text-sage font-bold">75 % bis 100 %</span> der Kursgebühren für diese Stressregulations- und Haltungskurse.
            </p>
            <ul className="space-y-6 font-sans text-base lg:text-lg font-medium text-paper/70 mt-8">
              <li className="flex gap-6"><span className="text-sage font-bold tracking-widest">01</span> Perfekt für Lehrkräfte & ErzieherInnen zur präventiven Stressbewältigung</li>
              <li className="flex gap-6"><span className="text-sage font-bold tracking-widest">02</span> Anatomisch präzise Haltungsübungen für einen gesunden Rücken</li>
              <li className="flex gap-6"><span className="text-sage font-bold tracking-widest">03</span> Praxistaugliche Achtsamkeits- & Atemübungen (Vagusnerv)</li>
            </ul>
          </div>
          
          <div className="bg-paper/5 border border-paper/10 rounded-[2.5rem] p-10 lg:p-14 flex flex-col justify-center">
            <div className="mb-10">
              <div className="w-16 h-16 rounded-2xl bg-terracotta/20 flex items-center justify-center text-terracotta mb-8">
                 <ClipboardList className="w-8 h-8" />
              </div>
              <h4 className="font-serif text-3xl text-paper mb-4">Voranmeldung</h4>
              <span className="font-sans font-bold text-xs uppercase tracking-widest text-paper/50 block mb-6">Start im Januar 2027</span>
              <p className="font-sans text-lg font-medium text-paper/70 leading-relaxed">
                Sichere dir einen Platz auf der exklusiven Voranmeldeliste. Wir kontaktieren dich, sobald die Termine und Kassen-Zulassungen vorliegen – noch vor offiziellem Buchungsstart.
              </p>
            </div>
            <MagneticButton
              onClick={() => onViewChange('contact')}
              className="bg-paper text-charcoal px-8 py-4 rounded-full font-sans text-sm font-bold uppercase tracking-widest hover:bg-terracotta hover:text-paper transition-colors w-fit"
              strength={30}
            >
              <span className="pointer-events-none">Jetzt Eintragen</span>
            </MagneticButton>
          </div>
        </motion.div>
      </section>

      {/* 4. SGB V ERSTATTUNGS-RECHNER (Reimbursement Calculator) */}
      <section className="max-w-7xl mx-auto px-6 mt-20 md:mt-32 relative z-30">
        <div className="bg-stone/40 border border-charcoal/5 rounded-[2rem] sm:rounded-[3rem] p-8 sm:p-10 lg:p-16">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-16">
            <div className="max-w-2xl">
              <span className="font-sans font-bold text-xs uppercase tracking-widest text-terracotta flex items-center gap-2 mb-4">
                <Calculator className="w-4 h-4" /> Krankenkassen-Rechner
              </span>
              <h3 className="font-serif text-4xl lg:text-5xl text-charcoal leading-tight">
                Berechne deine <span className="italic text-sage">Rückerstattung</span>.
              </h3>
              <p className="font-sans text-charcoal/70 text-lg font-medium leading-relaxed mt-4">
                Unsere Präventionskurse sind nach § 20 SGB V von der Zentralen Prüfstelle Prävention (ZPP) zertifiziert. Gib deine Krankenkasse und Kursgebühr ein, um deine persönliche Erstattung sofort zu berechnen.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            
            {/* Calculator Inputs (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
              
              {/* Kassen Selector */}
              <div className="space-y-4">
                <label className="font-sans font-bold text-xs uppercase tracking-widest text-charcoal block">
                  1. Deine Krankenkasse wählen
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: 'tk', label: 'TK' },
                    { id: 'barmer', label: 'Barmer' },
                    { id: 'aok', label: 'AOK' },
                    { id: 'dak', label: 'DAK' },
                    { id: 'ikk', label: 'IKK classic' },
                    { id: 'other', label: 'Andere Kasse' }
                  ].map((k) => (
                    <button
                      key={k.id}
                      onClick={() => setSelectedKasse(k.id)}
                      className={`py-4 px-4 font-sans text-xs font-bold uppercase tracking-wider rounded-sm border text-center transition-all cursor-pointer relative ${
                        selectedKasse === k.id
                          ? 'bg-charcoal text-paper border-charcoal shadow-inner translate-y-[1px]'
                          : 'bg-white text-charcoal border-charcoal/10 hover:border-charcoal/20 hover:-translate-y-[1px]'
                      }`}
                    >
                      {selectedKasse === k.id && (
                        <div className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-terracotta" />
                      )}
                      {k.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Slider for Kursgebühr as a vintage wood ruler */}
              <div className="space-y-6 bg-white p-6 rounded-sm border border-charcoal/10 shadow-xs relative">
                <div className="absolute top-0 left-0 w-full h-[3px] bg-terracotta/30" />
                <div className="flex justify-between items-center">
                  <label className="font-sans font-bold text-xs uppercase tracking-widest text-charcoal">
                    2. Kursgebühr festlegen
                  </label>
                  <span className="font-mono font-bold text-base text-charcoal bg-[#FAF8F5] px-3 py-1 rounded-sm border border-charcoal/10 shadow-inner">
                    {courseFee} €
                  </span>
                </div>

                <div className="space-y-4">
                  <input
                    type="range"
                    min="100"
                    max="200"
                    step="5"
                    value={courseFee}
                    onChange={(e) => setCourseFee(parseInt(e.target.value))}
                    className="w-full h-1 bg-charcoal/15 rounded-lg appearance-none cursor-pointer accent-terracotta"
                  />
                  
                  {/* Skeuomorphic Ruler Tick Marks */}
                  <div className="flex justify-between px-1 pointer-events-none text-[8px] font-mono text-charcoal/40 font-bold select-none leading-none">
                    {[100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200].map(v => (
                      <div key={v} className="flex flex-col items-center gap-1">
                        <div className="w-[1px] h-1.5 bg-charcoal/30" />
                        <span>{v === 100 || v === 150 || v === 200 ? `${v}€` : '|'}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>

            {/* Calculations Output (7 cols) - Re-imagined as a physical clinical checkout prescription slip */}
            <div 
              className="paper-card lg:col-span-7 p-8 lg:p-12 rounded-sm border border-charcoal/10 shadow-lg space-y-8 transform rotate-1 relative bg-white overflow-hidden"
              data-cursor-text="Beleg berechnen"
            >
              {/* Notebook margin lines */}
              <div className="absolute inset-0 z-0 opacity-[0.03] journal-grid pointer-events-none" />
              <div className="absolute left-8 top-0 bottom-0 w-[1px] bg-red-400/10 pointer-events-none" />

              {/* Vintage official-looking ink stamp watermarked behind content */}
              <div className="absolute top-28 right-8 border-2 border-dashed border-red-500/10 text-red-500/10 font-bold tracking-widest text-[10px] md:text-xs uppercase px-2 py-1 rounded-sm rotate-[-12deg] z-0 select-none pointer-events-none font-mono">
                § 20 SGB V ZPP-Zertifiziert
              </div>
              
              {/* Paperclip skeuomorphic visual decoration */}
              <div className="absolute top-3 right-12 w-6 h-12 border-2 border-charcoal/20 rounded-full opacity-40 transform rotate-12 z-20 pointer-events-none" />
              
              <div className="relative z-10 flex items-center justify-between border-b border-charcoal/10 pb-4 mb-2">
                <span className="font-sans font-bold text-xs uppercase tracking-widest text-charcoal">
                  Auszug & Erstattungs-Prüfung
                </span>
                <span className="font-handwritten text-xl text-terracotta rotate-2 select-none">
                  * Kassen-Rückerstattung
                </span>
              </div>

              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
                
                {/* Reimbursed box */}
                <div className="bg-[#FAF8F5] rounded-sm p-4 border border-charcoal/10 text-center flex flex-col justify-center">
                  <span className="font-sans font-bold text-[8px] uppercase tracking-widest text-sage block mb-1">
                    Erstattung (Kasse)
                  </span>
                  <span className="font-serif italic text-3xl text-olive font-semibold block my-1">
                    -{calculatedReimbursement.toFixed(0)} €
                  </span>
                  <span className="font-sans text-[10px] text-charcoal-light font-medium">
                    ({(policy.reimbursementPercentage * 100).toFixed(0)}% bis max. {policy.capPerCourse}€)
                  </span>
                </div>

                {/* Eigenanteil box */}
                <div className="bg-[#FAF8F5] rounded-sm p-4 border border-charcoal/10 text-center flex flex-col justify-center">
                  <span className="font-sans font-bold text-[8px] uppercase tracking-widest text-terracotta block mb-1">
                    Dein Eigenanteil
                  </span>
                  <span className="font-serif italic text-3xl text-terracotta font-semibold block my-1">
                    {remainingContribution.toFixed(0)} €
                  </span>
                  <span className="font-sans text-[10px] text-charcoal-light font-medium">
                    einmalige Gebühr
                  </span>
                </div>

                {/* Savings per Year */}
                <div className="bg-[#FAF8F5] rounded-sm p-4 border border-charcoal/10 text-center flex flex-col justify-center">
                  <span className="font-sans font-bold text-[8px] uppercase tracking-widest text-charcoal block mb-1">
                    Zuschuss / Jahr
                  </span>
                  <span className="font-serif italic text-3xl text-charcoal font-semibold block my-1">
                    {yearlySavings.toFixed(0)} €
                  </span>
                  <span className="font-sans text-[10px] text-charcoal-light font-medium">
                    bei {policy.coursesPerYear} Kursen / Jahr
                  </span>
                </div>

              </div>

              {/* Progress bar visual as a real ticket gauge */}
              <div className="relative z-10 space-y-2">
                <div className="flex justify-between text-[10px] font-sans font-bold uppercase tracking-wider text-charcoal-light">
                  <span>Kassenzuschuss</span>
                  <span>Eigenanteil</span>
                </div>
                <div className="h-3 w-full rounded-sm bg-[#FCFBF9] border border-charcoal/10 overflow-hidden flex">
                  <motion.div
                    animate={{ width: `${(calculatedReimbursement / courseFee) * 100}%` }}
                    transition={{ duration: 0.5 }}
                    className="h-full bg-sage"
                  />
                  <div className="flex-grow h-full bg-terracotta/80" />
                </div>
                <div className="flex justify-between text-[10px] font-sans text-charcoal-light font-medium">
                  <span>{((calculatedReimbursement / courseFee) * 100).toFixed(0)}% erstattet</span>
                  <span>{((remainingContribution / courseFee) * 100).toFixed(0)}% Eigenanteil</span>
                </div>
              </div>

              {/* Specific details */}
              <div className="relative z-10 border-t border-charcoal/10 pt-6 space-y-4">
                <span className="font-sans font-bold text-xs uppercase tracking-widest text-charcoal block">
                  Regelungen für {policy.name}
                </span>
                <ul className="space-y-3">
                  {policy.specialRules.map((rule, idx) => (
                    <li key={idx} className="flex gap-4 items-start font-sans text-sm text-charcoal-light leading-relaxed font-light font-normal">
                      <CheckCircle className="w-4 h-4 text-sage shrink-0 mt-1" />
                      <span className="font-normal text-charcoal-light">{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tear off effect line */}
              <div className="relative z-10 border-t-2 border-dashed border-charcoal/15 pt-4 mt-6 text-center text-[9px] font-mono tracking-widest text-charcoal/40 uppercase">
                --- Beleg am Trimesterende abtrennen ---
              </div>

            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
