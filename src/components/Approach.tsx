import { motion } from 'motion/react';
import { Activity, Heart, Leaf } from 'lucide-react';
import lineArt1 from '../assets/images/yoga_line_art_1_1782518371437.jpg';

export default function Approach() {
  return (
    <section className="w-full relative z-20 bg-paper py-20 md:py-32 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 relative items-start">
        
        {/* Sticky Left Column */}
        <div className="w-full lg:w-5/12 lg:sticky lg:top-32 h-fit flex flex-col">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif font-light text-5xl lg:text-7xl tracking-tight text-charcoal leading-[1.1] mb-8"
          >
            Mein <br /><span className="italic text-sage">Ansatz.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-charcoal/70 text-xl font-sans leading-relaxed mb-12 max-w-md"
          >
            Die Kombination aus wissenschaftlicher Pädagogik und der jahrtausendealten Tradition des Yoga schafft einen ganzheitlichen Raum für Entwicklung, Resilienz und inneres Wachstum.
          </motion.p>
          <motion.div
             initial={{ opacity: 0, rotate: -2, scale: 0.95 }}
             whileInView={{ opacity: 1, rotate: -1.5, scale: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 1, delay: 0.3 }}
             className="w-full max-w-sm aspect-[4/3] bg-white p-6 shadow-md border border-charcoal/5 relative mt-auto transform -rotate-2 rounded-sm"
             data-cursor-text="Fig. 1: Erdung"
          >
             {/* Skeuomorphic washi tape */}
             <div className="washi-tape-top" />
             <img src={lineArt1} alt="Yoga Line Art" loading="lazy" className="w-full h-full object-contain opacity-85 mix-blend-multiply brightness-[1.05]" />
             {/* Handwritten figure caption */}
             <span className="absolute bottom-1 right-6 font-handwritten text-lg text-charcoal/60 italic">
               Fig. 1: Körperwahrnehmung
             </span>
          </motion.div>
        </div>

        {/* Scrolling Right Column */}
        <div className="w-full lg:w-7/12 space-y-12 lg:space-y-32 lg:pt-32 pb-0 lg:pb-32">
          {[
            {
              icon: Activity,
              title: "Wissenschaftlich Fundiert",
              desc: "Als zertifizierte Pädagogin integriere ich aktuelle Erkenntnisse aus der Lernforschung und Entwicklungspsychologie in jede Stunde."
            },
            {
              icon: Heart,
              title: "Traumasensibel",
              desc: "Der Raum, den wir kreieren, ist sicher, einladend und frei von Leistungsdruck. Achtsamkeit steht immer im Vordergrund."
            },
            {
              icon: Leaf,
              title: "Ganzheitliche Entwicklung",
              desc: "Es geht nicht nur um körperliche Flexibilität, sondern um die Stärkung der mentalen Resilienz und emotionalen Balance."
            }
          ].map((item, idx) => {
            const tabColors = ['bg-sage', 'bg-terracotta', 'bg-olive'];
            const textColors = ['text-sage', 'text-terracotta', 'text-olive'];
            const bgTints = ['bg-sage/5', 'bg-terracotta/5', 'bg-olive/5'];
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: 30, rotate: idx % 2 === 0 ? 1 : -1 }}
                whileInView={{ opacity: 1, x: 0, rotate: idx % 2 === 0 ? 0.5 : -0.5 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="paper-card p-8 lg:p-12 rounded-sm flex flex-col items-start gap-8 border border-charcoal/10 shadow-md hover:shadow-lg transition-all duration-500 relative overflow-hidden bg-white group w-full"
              >
                {/* Ledger lines background */}
                <div className="absolute inset-0 z-0 opacity-[0.03] journal-grid pointer-events-none" />
                
                {/* Index Folder Tab peeking from top-right */}
                <div className={`absolute top-0 right-12 h-6 px-4 ${tabColors[idx]} rounded-b-sm flex items-center justify-center shadow-xs z-10 select-none`}>
                  <span className="font-mono text-[9px] font-bold tracking-widest text-paper uppercase">
                    Teil 0{idx + 1}
                  </span>
                </div>

                {/* Red margin line like a notebook page */}
                <div className="absolute left-6 md:left-8 top-0 bottom-0 w-[1px] bg-red-400/10 pointer-events-none" />

                <div className="relative z-10 w-full pl-6 md:pl-10 space-y-6">
                  <div className="flex justify-between items-start">
                    <div className={`w-14 h-14 rounded-full ${bgTints[idx]} border border-charcoal/5 flex items-center justify-center ${textColors[idx]} shrink-0 shadow-xs`}>
                      <item.icon size={24} strokeWidth={1.5} />
                    </div>
                    
                    <span className="font-handwritten text-xl text-charcoal/40 italic rotate-[-2deg] select-none">
                      Ref: {['Zertifiziert', 'Traumasensitiv', 'Salutogenetisch'][idx]}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-2xl lg:text-3xl font-serif text-charcoal tracking-tight group-hover:text-terracotta transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-lg text-charcoal-light leading-relaxed font-sans font-light">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
