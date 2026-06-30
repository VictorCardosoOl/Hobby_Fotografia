import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PORTFOLIO } from '../data';
import Lightbox from './Lightbox';

export default function Gallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeImgIndex, setActiveImgIndex] = useState(0);

  const images = PORTFOLIO.map(item => item.url);

  const openLightbox = (index: number) => {
    setActiveImgIndex(index);
    setLightboxOpen(true);
  };

  return (
    <section id="portfolio" className="py-24 md:py-32 bg-surface">
      <div className="px-4 md:px-8 max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-20 flex justify-between items-end"
        >
          <h2 className="font-serif text-5xl md:text-7xl text-ink">Selected <span className="relative inline-block"><span className="absolute inset-0 bg-vibrant-yellow organic-shape scale-110 -z-10 opacity-80" /><span className="italic font-light">Works</span></span></h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {PORTFOLIO.map((item, idx) => (
            <motion.div
              key={item.id}
              onClick={() => openLightbox(idx)}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: idx % 2 === 0 ? 0 : 0.2, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative flex flex-col gap-5 cursor-pointer ${
                item.aspect === 'landscape' ? 'md:col-span-2' : ''
              }`}
            >
              <div className="overflow-hidden bg-neutral-100 w-full relative rounded-[2.5rem] shadow-sm group-hover:shadow-2xl transition-all duration-700">
                <div 
                  className={`w-full relative ${
                    item.aspect === 'portrait' ? 'pb-[125%]' : 'pb-[66%]'
                  }`}
                >
                  <img
                    src={item.url}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
                
                {/* Mood overlay */}
                <div className="absolute inset-0 bg-ink/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                
                {/* Liquid Glass Revealer */}
                <div className="absolute bottom-4 left-4 right-4 md:bottom-8 md:left-8 md:right-8 opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700 ease-[0.16,1,0.3,1]">
                  <div className="liquid-glass p-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                    <div>
                      <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-neutral-500 mb-2 block">{item.category}</span>
                      <h3 className="font-serif text-2xl md:text-4xl text-ink font-normal">{item.title}</h3>
                    </div>
                    <span className="w-10 h-10 rounded-full border border-ink/20 flex items-center justify-center group-hover:bg-vibrant-yellow transition-colors duration-500 shrink-0">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 11L11 1M11 1H3.5M11 1V8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {lightboxOpen && (
        <Lightbox 
          images={images}
          activeIndex={activeImgIndex}
          onClose={() => setLightboxOpen(false)}
          onNavigate={setActiveImgIndex}
        />
      )}
    </section>
  );
}
