import { motion } from 'motion/react';
import { Instagram, Mail, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-ink pt-32 pb-12 px-4 md:px-8 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24 space-y-8"
        >
          <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white">Let's <span className="italic text-ink bg-vibrant-yellow px-4 inline-block transform -rotate-1 rounded-sm">Create</span>.</h2>
          <a 
            href="mailto:contact@victorcunha.com" 
            className="inline-block text-lg md:text-xl font-medium text-neutral-400 hover:text-vibrant-yellow transition-colors border-b border-neutral-800 hover:border-vibrant-yellow pb-1"
          >
            contact@victorcunha.com
          </a>
        </motion.div>

        <div className="w-full flex flex-col md:flex-row justify-between items-center gap-8 pt-8 border-t border-neutral-900">
          <p className="text-xs text-neutral-600 uppercase tracking-widest">
            © {new Date().getFullYear()} Victor Cunha. All rights reserved.
          </p>
          
          <div className="flex gap-6">
            <a href="#" className="text-neutral-500 hover:text-vibrant-yellow transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="text-neutral-500 hover:text-vibrant-yellow transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="text-neutral-500 hover:text-vibrant-yellow transition-colors">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
