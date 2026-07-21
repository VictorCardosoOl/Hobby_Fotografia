import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { PORTFOLIO } from '../data';
import { GalleryCard } from './GalleryCard';

export default function Gallery() {
  const navigate = useNavigate();

  const handleCardClick = (id: string) => {
    navigate(`/album/${id}`);
  };

  return (
    <section id="portfolio" className="py-24 md:py-32 2xl:py-48 3xl:py-64 bg-surface">
      <div className="px-4 md:px-8 2xl:px-12 3xl:px-20 max-w-[2560px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-20 flex justify-between items-end border-b border-neutral-200 pb-12"
        >
          <h2 className="font-serif text-[clamp(3rem,6vw,6rem)] text-ink tracking-normal flex flex-wrap gap-x-4">
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Trabalhos
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="italic font-light text-neutral-500"
            >
              Selecionados
            </motion.span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {PORTFOLIO.map((item, idx) => (
            <GalleryCard 
              key={item.id} 
              item={item} 
              index={idx}
              onClick={() => handleCardClick(item.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

