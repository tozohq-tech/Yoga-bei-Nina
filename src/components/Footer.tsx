/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Leaf, ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Footer() {
  const [activeModal, setActiveModal] = useState<'impressum' | 'datenschutz' | null>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-stone border-t border-charcoal/5 pt-32 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-32">
          {/* Brand Block */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <span className="font-logo italic text-3xl md:text-4xl tracking-tight text-charcoal">Yoga bei Nina.</span>
            </div>
            <p className="font-sans text-sm font-medium text-charcoal/75 leading-relaxed max-w-sm">
              Achtsamkeit, Salutogenese und Resilienz. Wissenschaftlich fundierte Yogapraxis für pädagogische Fachkräfte und Eltern.
            </p>
          </div>

          {/* Contact & Legal */}
          <div className="flex flex-col md:items-end space-y-4">
            <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-charcoal/60 mb-4">Rechtliches</h4>
            <button
              onClick={() => setActiveModal('impressum')}
              className="font-sans text-sm text-charcoal/85 hover:text-charcoal transition-colors focus:outline-none font-semibold cursor-pointer"
            >
              Impressum
            </button>
            <button
              onClick={() => setActiveModal('datenschutz')}
              className="font-sans text-sm text-charcoal/85 hover:text-charcoal transition-colors focus:outline-none font-semibold cursor-pointer"
            >
              Datenschutzerklärung
            </button>
          </div>
        </div>

        <div className="border-t border-charcoal/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <span className="font-sans font-bold text-[10px] uppercase tracking-widest text-charcoal/60">
            © {new Date().getFullYear()} Yoga bei Nina.
          </span>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-3 font-sans font-bold text-[10px] uppercase tracking-widest text-charcoal/60 hover:text-terracotta transition-colors group focus:outline-none cursor-pointer"
          >
            Nach Oben
            <span className="w-8 h-8 rounded-full border border-charcoal/15 flex items-center justify-center group-hover:border-terracotta/30 transition-colors bg-white shadow-sm group-hover:shadow-md">
              <ArrowUp className="w-3 h-3" />
            </span>
          </button>
        </div>
      </div>

      {/* MODALS */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-paper/90 backdrop-blur-md flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              className="bg-stone border border-charcoal/5 p-10 md:p-16 max-w-2xl w-full max-h-[85vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-12 pb-6 border-b border-charcoal/10">
                <h3 className="font-serif text-3xl text-charcoal">
                  {activeModal === 'impressum' ? 'Impressum' : 'Datenschutz'}
                </h3>
                <button
                  onClick={() => setActiveModal(null)}
                  className="font-mono text-[10px] uppercase tracking-[0.2em] text-charcoal hover:text-terracotta transition-colors pb-1 border-b border-transparent hover:border-terracotta/30 focus:outline-none"
                >
                  Schließen
                </button>
              </div>

              <div className="space-y-8 font-sans text-sm text-charcoal/85 font-medium leading-relaxed">
                {activeModal === 'impressum' ? (
                  <>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-sage block mb-2">Angaben gemäß § 5 TMG</span>
                      <p>
                        Nina Rodenjohann <br />
                        Yogapraxis Yoga bei Nina <br />
                        Kölner Straße 184 <br />
                        47805 Krefeld
                      </p>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-sage block mb-2">Kontakt</span>
                      <p>
                        Telefon: +49 (0) 2151 123456 <br />
                        E-Mail: nina.rodenjohann@yoga-bei-nina.de
                      </p>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-sage block mb-2">Berufsbezeichnung</span>
                      <p>
                        Freiberufliche Yogalehrerin und Pädagogin (Lehramt Sek. I, staatl. anerkannte Erzieherin). Zertifiziert an der Yoga-Ayurveda-Akademie Krefeld.
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-sage block mb-2">1. Datenschutz</span>
                      <p>Wir nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Personenbezogene Daten werden nur im technisch notwendigen Umfang erhoben.</p>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-sage block mb-2">2. Datenerhebung</span>
                      <p>Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben zwecks Bearbeitung gespeichert. Diese Daten geben wir nicht ohne Einwilligung weiter.</p>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-sage block mb-2">3. Cookies</span>
                      <p>Diese Seite arbeitet lokal; es werden keine Tracking-Cookies von Drittanbietern geladen. Ihre Privatsphäre bleibt vollkommen gewahrt.</p>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
