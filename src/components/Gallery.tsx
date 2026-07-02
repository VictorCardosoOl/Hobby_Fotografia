import { motion } from 'motion/react';
import { PORTFOLIO } from '../data';
import { GalleryCard } from './GalleryCard';

export default function Gallery() {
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
            <GalleryCard 
              key={item.id} 
              item={item} 
              index={idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
