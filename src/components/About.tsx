import { motion } from 'motion/react';
import { AWARDS } from '../data';
import { siteConfig } from '../config';

export default function About() {
  return (
    <section id="about" className="py-32 px-4 md:px-8 max-w-7xl mx-auto bg-surface">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        
        {/* Bio */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          <div className="space-y-8">
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-ink leading-tight tracking-wide">
              Capturing the <span className="italic font-light text-neutral-500">invisible</span> spaces between moments.
            </h2>
            <p className="text-neutral-600 font-sans text-lg md:text-xl leading-relaxed font-light max-w-lg">
              Based in {siteConfig.location}, working globally. Focusing on editorial, fashion, and fine art photography with an emphasis on raw emotion and architectural light.
            </p>
          </div>
          
          <div className="flex items-center gap-8 mt-12">
            <div className="w-28 h-36 rounded-t-full overflow-hidden bg-neutral-200 shrink-0 border border-neutral-300">
              <img 
                src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400&h=400" 
                alt={siteConfig.name}
                className="w-full h-full object-cover grayscale opacity-90 mix-blend-multiply" 
              />
            </div>
            <div>
              <p className="text-ink font-serif text-2xl italic tracking-wider">{siteConfig.name}</p>
              <p className="text-neutral-500 font-medium text-[10px] tracking-[0.3em] uppercase mt-2">{siteConfig.role}</p>
            </div>
          </div>
        </motion.div>

        {/* Awards */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:pl-16 lg:border-l border-neutral-200 space-y-12"
        >
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-ink mb-8 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-accent"></span>
              Selected Recognition
            </h3>
            <ul className="space-y-6">
              {AWARDS.map((award, idx) => (
                <li key={idx} className="group cursor-default border-b border-neutral-200 pb-6 flex items-baseline justify-between hover:border-ink transition-colors">
                  <div className="space-y-1">
                    <p className="font-serif text-xl md:text-2xl text-ink font-medium group-hover:translate-x-2 transition-transform">{award.title}</p>
                    <p className="font-sans text-sm text-neutral-500">{award.organization}</p>
                  </div>
                  <span className="font-mono text-xs text-neutral-400 font-medium bg-neutral-100 px-2 py-1 rounded-sm">{award.year}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
