import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface ImageRevealProps {
  src: string;
  alt: string;
  className?: string;
  delay?: number;
}

export default function ImageReveal({ src, alt, className = '', delay = 0 }: ImageRevealProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '100%' }}
        whileInView={{ y: '0%' }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay }}
        className="absolute inset-0 bg-paper z-10 origin-bottom"
        style={{ transformOrigin: 'bottom' }}
      />
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        initial={{ scale: 1.2 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: delay + 0.1 }}
        className="w-full h-full object-cover"
      />
    </div>
  );
}
