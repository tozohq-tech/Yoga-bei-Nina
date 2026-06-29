import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, RefreshCw, Volume2, VolumeX } from 'lucide-react';

export default function BreathingAnchor() {
  const [breathingMode, setBreathingMode] = useState<'vagus' | 'box' | '478'>('vagus');
  const [isPlaying, setIsPlaying] = useState(false);
  const [phase, setPhase] = useState<'inhale' | 'hold1' | 'exhale' | 'hold2'>('inhale');
  const [timeLeft, setTimeLeft] = useState(4); // remaining seconds in current phase
  const [cycleCount, setCycleCount] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(false);

  // Web Audio Synth references
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  const startAudio = () => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioContextRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Create oscillator
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(110, ctx.currentTime);

      // Create gain (volume)
      const gainNode = ctx.createGain();
      gainNode.gain.setValueAtTime(0, ctx.currentTime);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start();

      oscillatorRef.current = osc;
      gainNodeRef.current = gainNode;
    } catch (e) {
      console.warn("Audio Context not supported", e);
    }
  };

  const stopAudio = () => {
    if (oscillatorRef.current) {
      try {
        oscillatorRef.current.stop();
        oscillatorRef.current.disconnect();
      } catch (e) {}
      oscillatorRef.current = null;
    }
    gainNodeRef.current = null;
  };

  // Adjust audio pitch & gain dynamically based on phase & isPlaying & soundEnabled
  useEffect(() => {
    if (!isPlaying || !soundEnabled) {
      stopAudio();
      return;
    }

    if (!oscillatorRef.current || !gainNodeRef.current) {
      startAudio();
    }

    const ctx = audioContextRef.current;
    const osc = oscillatorRef.current;
    const gainNode = gainNodeRef.current;

    if (ctx && osc && gainNode) {
      const duration = timeLeft;
      const now = ctx.currentTime;

      if (phase === 'inhale') {
        gainNode.gain.linearRampToValueAtTime(0.12, now + duration);
        osc.frequency.exponentialRampToValueAtTime(165, now + duration);
      } else if (phase === 'hold1') {
        gainNode.gain.setValueAtTime(0.12, now);
        osc.frequency.setValueAtTime(165, now);
      } else if (phase === 'exhale') {
        gainNode.gain.linearRampToValueAtTime(0.01, now + duration);
        osc.frequency.exponentialRampToValueAtTime(110, now + duration);
      } else { // hold2
        gainNode.gain.setValueAtTime(0.01, now);
        osc.frequency.setValueAtTime(110, now);
      }
    }
  }, [isPlaying, phase, soundEnabled, timeLeft]);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, []);

  // Timer loop
  useEffect(() => {
    if (!isPlaying) {
      setPhase('inhale');
      setTimeLeft(4);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          // Determine next phase
          let nextPhase: 'inhale' | 'hold1' | 'exhale' | 'hold2' = 'inhale';
          let nextDuration = 4;

          if (breathingMode === 'vagus') {
            if (phase === 'inhale') {
              nextPhase = 'hold1';
              nextDuration = 2;
            } else if (phase === 'hold1') {
              nextPhase = 'exhale';
              nextDuration = 6;
            } else {
              nextPhase = 'inhale';
              nextDuration = 4;
              setCycleCount((c) => c + 1);
            }
          } else if (breathingMode === 'box') {
            if (phase === 'inhale') {
              nextPhase = 'hold1';
              nextDuration = 4;
            } else if (phase === 'hold1') {
              nextPhase = 'exhale';
              nextDuration = 4;
            } else if (phase === 'exhale') {
              nextPhase = 'hold2';
              nextDuration = 4;
            } else {
              nextPhase = 'inhale';
              nextDuration = 4;
              setCycleCount((c) => c + 1);
            }
          } else { // 4-7-8
            if (phase === 'inhale') {
              nextPhase = 'hold1';
              nextDuration = 7;
            } else if (phase === 'hold1') {
              nextPhase = 'exhale';
              nextDuration = 8;
            } else {
              nextPhase = 'inhale';
              nextDuration = 4;
              setCycleCount((c) => c + 1);
            }
          }

          setPhase(nextPhase);
          return nextDuration;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPlaying, phase, breathingMode]);

  const handleModeChange = (mode: 'vagus' | 'box' | '478') => {
    setBreathingMode(mode);
    setPhase('inhale');
    setTimeLeft(4);
    setCycleCount(0);
    setIsPlaying(false);
    stopAudio();
  };

  const getScale = () => {
    if (!isPlaying) return 1.0;
    switch (phase) {
      case 'inhale': return 1.8;
      case 'hold1': return 1.8;
      case 'exhale': return 1.0;
      case 'hold2': return 1.0;
      default: return 1.0;
    }
  };

  const getTotalPhaseDuration = () => {
    if (breathingMode === 'vagus') {
      if (phase === 'inhale') return 4;
      if (phase === 'hold1') return 2;
      return 6; // exhale
    } else if (breathingMode === 'box') {
      return 4; 
    } else { // '478'
      if (phase === 'inhale') return 4;
      if (phase === 'hold1') return 7;
      return 8; 
    }
  };

  const getPhaseInstruction = () => {
    switch (phase) {
      case 'inhale': return 'Einatmen';
      case 'hold1': return 'Halten';
      case 'exhale': return 'Ausatmen';
      case 'hold2': return 'Halten';
      default: return 'Bereitmachen';
    }
  };

  const breathProgress = timeLeft / getTotalPhaseDuration();

  return (
    <section className="w-full py-32 px-6 lg:px-12 bg-[#FAF8F5] border-t border-b border-charcoal/[0.05] relative z-30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-sans font-bold text-[10px] uppercase tracking-widest text-sage block mb-4"
          >
            Achtsamkeits-Pause
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-serif font-light text-5xl lg:text-6xl tracking-tight text-charcoal mb-6 text-balance"
          >
            Der interaktive <span className="italic text-terracotta">Atem-Anker</span>.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-sans text-charcoal-light text-lg lg:text-xl leading-relaxed font-light text-balance"
          >
            Nimm dir einen kurzen Moment der Selbstfürsorge. Wähle eine wissenschaftlich erprobte Atemtechnik, schließe optional die Augen und folge dem ankernden Kreis zur Regulierung deines Nervensystems.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-stretch">
          {/* Left/Top Column: Info & Selector Tabs */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 order-2 lg:order-1">
            <div className="flex flex-col gap-6">
              {[
                {
                  id: 'vagus',
                  title: 'Vagus-Atmung (Calm & Reset)',
                  desc: '4s Einatmen – 2s Halten – 6s Ausatmen. Optimal zur tiefen Aktivierung des Parasympathikus und unmittelbarer Reduzierung von Stress.',
                  badge: 'Stressregulation'
                },
                {
                  id: 'box',
                  title: 'Box-Atmung (Fokus & Balance)',
                  desc: '4s Einatmen – 4s Halten – 4s Ausatmen – 4s Halten. Nutze diese Technik für glasklare Konzentration und mentale Klarheit.',
                  badge: 'Fokus & Erdung'
                },
                {
                  id: '478',
                  title: 'Relaxing 4-7-8 (Deep Sleep)',
                  desc: '4s Einatmen – 7s Halten – 8s Ausatmen. Die ultimative schlaffördernde Atemtechnik zur Beruhigung kreisender Gedanken.',
                  badge: 'Tiefenentspannung'
                }
              ].map((mode) => (
                <button
                  key={mode.id}
                  onClick={() => handleModeChange(mode.id as any)}
                  className={`text-left p-6 lg:p-8 rounded-sm border transition-all duration-500 cursor-pointer flex flex-col gap-3 relative overflow-hidden ${
                    breathingMode === mode.id
                      ? 'bg-charcoal text-paper border-charcoal shadow-md scale-[1.01]'
                      : 'bg-white text-charcoal border-charcoal/10 hover:border-charcoal/20 hover:shadow-xs'
                  }`}
                >
                  {breathingMode === mode.id && (
                    <div className="absolute top-0 left-0 w-[4px] h-full bg-terracotta" />
                  )}
                  <div className="flex justify-between items-center w-full relative z-10">
                    <span className="font-serif text-lg lg:text-xl font-normal tracking-tight">{mode.title}</span>
                    <span className={`font-sans text-[8px] font-bold uppercase tracking-widest px-2 py-1 rounded-sm ${
                      breathingMode === mode.id ? 'bg-sage text-charcoal font-bold' : 'bg-charcoal/5 text-charcoal-light font-bold'
                    }`}>
                      {mode.badge}
                    </span>
                  </div>
                  <p className={`font-sans text-sm leading-relaxed relative z-10 ${
                    breathingMode === mode.id ? 'text-paper/70 font-light' : 'text-charcoal-light font-light'
                  }`}>
                    {mode.desc}
                  </p>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-6 p-6 bg-white rounded-sm border border-charcoal/10 shadow-xs">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setSoundEnabled(!soundEnabled)}
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                    soundEnabled 
                      ? 'bg-terracotta text-paper shadow-xs' 
                      : 'bg-charcoal/5 text-charcoal/60 hover:bg-charcoal/10'
                  }`}
                  title={soundEnabled ? "Sound stummschalten" : "Sound aktivieren"}
                >
                  {soundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
                </button>
                <div className="flex flex-col">
                  <span className="font-sans font-bold text-xs text-charcoal">Resonanz-Ton</span>
                  <span className="font-sans text-[11px] text-charcoal-light">
                    {soundEnabled ? 'Sanfter Sinus-Swell aktiv' : 'Klick zum Aktivieren'}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4 border-l border-charcoal/10 pl-6">
                <div className="text-right">
                  <span className="font-sans font-bold text-xs text-charcoal block">Atemzüge</span>
                  <span className="font-sans font-bold text-lg text-terracotta tabular-nums">{cycleCount} / 10</span>
                </div>
                <button
                  onClick={() => setCycleCount(0)}
                  className="w-10 h-10 rounded-full bg-charcoal/5 text-charcoal/60 hover:bg-charcoal/10 flex items-center justify-center transition-colors cursor-pointer"
                  title="Zurücksetzen"
                >
                  <RefreshCw size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* Right/Bottom Column: Animated Breathing Circle */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center p-4 order-1 lg:order-2 relative">
            
            <div className="absolute top-6 left-6 font-handwritten text-lg text-charcoal/40 max-w-[140px] leading-tight select-none rotate-[-6deg] hidden xl:block pointer-events-none">
              * Atme tief in den Bauchraum
            </div>
            <div className="absolute top-8 right-6 font-handwritten text-lg text-sage/75 max-w-[140px] leading-tight select-none rotate-[4deg] hidden xl:block pointer-events-none">
              * Fühle die vollkommene Stille
            </div>
            <div className="absolute bottom-6 right-8 font-handwritten text-lg text-terracotta/75 max-w-[140px] leading-tight select-none rotate-[-3deg] hidden xl:block pointer-events-none">
              * Lasse allen Alltagsdruck los
            </div>

            <div className="relative w-full max-w-[440px] aspect-square rounded-sm bg-[#FCFBF9] border border-charcoal/10 flex flex-col items-center justify-center p-10 shadow-md overflow-hidden group/canvas">
              <div className="absolute inset-0 z-0 opacity-[0.03] journal-grid pointer-events-none" />
              <div className="absolute left-8 top-0 bottom-0 w-[1px] bg-red-400/10 pointer-events-none" />

              <div className="absolute top-0 left-12 right-12 -translate-y-1/2 flex justify-between px-4 pointer-events-none z-30 select-none">
                {[...Array(5)].map((_, idx) => (
                  <div key={idx} className="w-2.5 h-5 bg-gradient-to-b from-stone via-paper to-stone rounded-full border border-charcoal/25 shadow-xs" />
                ))}
              </div>

              <div className="relative z-10 w-60 h-60 flex items-center justify-center">
                <svg className="absolute inset-0 w-full h-full transform -rotate-90 pointer-events-none z-20" viewBox="0 0 240 240">
                  <circle cx="120" cy="120" r="108" className="stroke-charcoal/[0.03] fill-none" strokeWidth="2" />
                  <motion.circle
                    cx="120"
                    cy="120"
                    r="108"
                    className="stroke-terracotta fill-none"
                    strokeWidth="4"
                    strokeLinecap="round"
                    animate={{ strokeDashoffset: (1 - breathProgress) * (2 * Math.PI * 108) }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    style={{ strokeDasharray: 2 * Math.PI * 108 }}
                  />
                </svg>

                <motion.div
                  animate={{ 
                    scale: getScale() * 1.15,
                    opacity: isPlaying ? [0.08, 0.22, 0.08] : 0.08
                  }}
                  transition={{
                    duration: isPlaying ? (phase === 'inhale' ? 4 : phase === 'exhale' ? 6 : 4) : 4,
                    ease: "easeInOut",
                    repeat: Infinity
                  }}
                  className="absolute inset-2 rounded-full border border-terracotta/20 bg-transparent"
                />

                <motion.div
                  animate={{ 
                    scale: getScale() * 1.05,
                    opacity: isPlaying ? [0.12, 0.3, 0.12] : 0.15
                  }}
                  transition={{
                    duration: isPlaying ? (phase === 'inhale' ? 4 : phase === 'exhale' ? 6 : 4) : 4,
                    ease: "easeInOut"
                  }}
                  className="absolute inset-6 rounded-full border border-sage/25 bg-transparent"
                />

                <motion.div
                  animate={{ scale: getScale() }}
                  transition={{
                    duration: isPlaying ? (phase === 'inhale' ? 4 : phase === 'exhale' ? 6 : 4) : 0.8,
                    ease: "easeInOut"
                  }}
                  className={`absolute inset-10 rounded-full shadow-md flex flex-col items-center justify-center transition-all duration-1000 ${
                    phase === 'inhale' 
                      ? 'bg-gradient-to-tr from-terracotta/25 to-terracotta/5 border border-terracotta/15 shadow-terracotta/5' 
                      : 'bg-gradient-to-tr from-sage/25 to-sage/5 border border-sage/15 shadow-sage/5'
                  }`}
                >
                  <span className="font-serif italic text-4xl font-light text-charcoal select-none mb-1">
                    {timeLeft}s
                  </span>
                  <span className="font-sans text-[9px] font-bold uppercase tracking-widest text-charcoal/50 select-none">
                    {getPhaseInstruction()}
                  </span>
                </motion.div>
              </div>

              <div className="relative z-10 mt-12 flex flex-col items-center gap-4">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="group flex items-center gap-4 bg-charcoal hover:bg-terracotta text-paper px-8 py-3.5 rounded-full font-sans text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer"
                >
                  {isPlaying ? (
                    <>
                      <Pause size={14} fill="currentColor" />
                      <span>Innehalten</span>
                    </>
                  ) : (
                    <>
                      <Play size={14} fill="currentColor" />
                      <span>Atempause starten</span>
                    </>
                  )}
                </button>

                <p className="font-sans text-xs text-charcoal-light text-center select-none font-medium max-w-[280px]">
                  {isPlaying 
                    ? 'Nimm einen tiefen Atemzug und folge dem Rhythmus.'
                    : 'Drücke Start, um eine 2-minütige Atempause zu beginnen.'
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
