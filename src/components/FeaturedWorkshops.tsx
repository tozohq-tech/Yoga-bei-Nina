import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { AppView, Workshop } from '../types';
import { useCMS } from '../hooks/useCMS';
import lineArt2 from '../assets/images/yoga_line_art_2_1782518398441.jpg';
import workshopTexture from '../assets/images/workshop_texture_wood_1782516423225.jpg';
import MagneticButton from './MagneticButton';
import SplitText from './SplitText';

interface FeaturedWorkshopsProps {
  onViewChange: (view: AppView) => void;
  onSelectWorkshop: (workshop: Workshop) => void;
}

export default function FeaturedWorkshops({ onViewChange, onSelectWorkshop }: FeaturedWorkshopsProps) {
  const { workshops: WORKSHOPS, loading } = useCMS();

  if (loading || !WORKSHOPS) return null;

  const featuredWorkshops = WORKSHOPS.slice(0, 2);

  return (
    <section className="w-full bg-charcoal text-paper py-24 md:py-32 px-6 lg:px-12 rounded-[2rem] md:rounded-[3rem] lg:rounded-[4rem] mb-12 max-w-[98%] mx-auto relative z-30 shadow-xl overflow-hidden">
      
      <div className="absolute top-0 right-0 w-[600px] aspect-square opacity-5 pointer-events-none translate-x-1/3 -translate-y-1/3">
         <img src={lineArt2} alt="Abstract Decoration" loading="lazy" className="w-full h-full object-contain invert" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="font-serif font-light text-5xl lg:text-7xl tracking-tight leading-none text-balance"
          >
            Aktuelle <br/><span className="italic text-sage">Workshops.</span>
          </motion.div>
          
          <MagneticButton
            onClick={() => onViewChange('workshops')}
            className="group flex items-center gap-4 text-paper/80 hover:text-paper transition-colors pb-2 cursor-pointer"
            strength={40}
          >
            <span className="font-sans font-medium uppercase tracking-widest text-sm">Alle Entdecken</span>
            <div className="w-12 h-12 rounded-full bg-paper/10 flex items-center justify-center group-hover:bg-paper group-hover:text-charcoal transition-all duration-300">
              <ArrowRight size={20} strokeWidth={1.5} />
            </div>
          </MagneticButton>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {featuredWorkshops.map((ws, i) => (
            <motion.div
              key={ws.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              onClick={() => {
                onSelectWorkshop(ws);
                // The onViewChange is handled in the parent, but we can call it here just to be safe
                // although the parent `onSelectWorkshop` in App.tsx also switches the view.
              }}
              className="group relative flex flex-col bg-paper/5 border border-paper/10 rounded-[2.5rem] p-8 lg:p-12 hover:bg-paper/10 transition-all duration-500 cursor-pointer overflow-hidden min-h-[400px]"
            >
              {/* Custom textured background on hover for ultimate tactile feel */}
              <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-10 transition-opacity duration-700 ease-in-out pointer-events-none">
                <img src={workshopTexture} alt="" loading="lazy" className="w-full h-full object-cover grayscale mix-blend-overlay" />
              </div>
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex justify-between items-start mb-16">
                  <span className="inline-block px-4 py-2 rounded-full border border-paper/20 text-xs tracking-widest uppercase text-paper/80 font-sans backdrop-blur-sm">
                    {ws.theme}
                  </span>
                </div>
                
                <div className="mt-auto">
                  <h3 className="font-serif text-3xl lg:text-4xl text-paper mb-6 group-hover:text-terracotta transition-colors duration-300 text-balance">
                    {ws.title}
                  </h3>
                  
                  <div className="flex flex-wrap gap-6 text-sm text-paper/60 font-sans uppercase tracking-widest border-t border-paper/10 pt-6 mt-6">
                    <span>{ws.date}</span>
                    <span>{ws.time}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
