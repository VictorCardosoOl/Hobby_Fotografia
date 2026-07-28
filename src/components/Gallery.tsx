import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { PORTFOLIO } from '../data';
import { GalleryCard } from './GalleryCard';

export default function Gallery() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState<string>('Todos');

  const categories = ['Todos', ...Array.from(new Set(PORTFOLIO.map(item => item.category)))];

  const filteredPortfolio = activeCategory === 'Todos' 
    ? PORTFOLIO 
    : PORTFOLIO.filter(item => item.category === activeCategory);

  const handleCardClick = (id: string) => {
    navigate(`/album/${id}`);
  };

  return (
    <section id="portfolio" className="py-16 md:py-20 lg:py-24 2xl:py-32 bg-surface">
      <div className="px-4 md:px-8 2xl:px-12 3xl:px-20 max-w-[2560px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-12 md:mb-16 flex flex-col md:flex-row justify-between items-start md:items-end border-b border-neutral-200 pb-8"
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

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap gap-4 mt-8 md:mt-0"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`text-[10px] md:text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 border-b pb-1 ${
                  activeCategory === category 
                    ? 'border-ink text-ink' 
                    : 'border-transparent text-neutral-400 hover:text-ink hover:border-ink/20'
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </motion.div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <AnimatePresence mode="popLayout">
            {filteredPortfolio.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
              >
                <GalleryCard 
                  item={item} 
                  index={idx}
                  onClick={() => handleCardClick(item.id)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

