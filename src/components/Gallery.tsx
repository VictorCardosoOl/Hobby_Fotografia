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
          className="mb-20 flex justify-between items-end border-b border-neutral-200 pb-12"
        >
          <h2 className="font-serif text-5xl md:text-7xl text-ink tracking-wide">Selected <span className="italic font-light text-neutral-500">Works</span></h2>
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
