import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading assets
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            onComplete();
          }, 800); // Wait a bit at 100%
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5; // Random jumps
      });
    }, 150);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-paper text-charcoal font-serif selection:bg-transparent"
      initial={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: '-100%', transition: { duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.2 } }}
    >
      <div className="noise"></div>
      
      <div className="relative w-full max-w-md px-12 flex flex-col items-center text-center">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="font-logo italic text-4xl md:text-5xl tracking-tight mb-8"
        >
          Yoga bei Nina.
        </motion.span>
        
        <div className="w-full h-[1px] bg-charcoal/10 relative overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-charcoal"
            initial={{ width: '0%' }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: 'easeOut' }}
          />
        </div>
        
        <div className="w-full flex justify-between mt-4 font-mono text-[10px] uppercase tracking-widest text-charcoal/40">
          <span>Laden...</span>
          <span>{progress >= 100 ? 100 : progress}%</span>
        </div>
      </div>
    </motion.div>
  );
}
