import { motion } from 'motion/react';

const SERVICES = [
  {
    id: 1,
    title: 'Editorial & Fashion',
    description: 'High-end imagery with a focus on narrative, texture, and architectural light. Tailored for brands and magazines seeking a cinematic aesthetic.',
  },
  {
    id: 2,
    title: 'Weddings & Elopements',
    description: 'A documentary approach infused with editorial glamour. Capturing raw emotion with a timeless aesthetic, ensuring your memories transcend trends.',
  },
  {
    id: 3,
    title: 'Premium Digital Delivery',
    description: 'Beyond the photographs, every client receives a bespoke, password-protected digital album—a modern, immersive viewing experience ready to be shared.',
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-surface-alt px-4 md:px-8 border-t border-neutral-200">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center md:text-left"
        >
          <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl text-ink tracking-wide">Serviços e <span className="italic font-light text-neutral-500">Abordagem</span></h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 pt-12">
          {SERVICES.map((srv, idx) => (
            <motion.div
              key={srv.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="group space-y-6 bg-surface p-10 border-t border-neutral-200 hover:border-ink transition-all duration-500"
            >
              <span className="font-serif italic text-3xl text-neutral-400">0{idx + 1}</span>
              <h3 className="font-serif text-3xl text-ink leading-tight tracking-wide">{srv.title}</h3>
              <p className="font-sans text-neutral-500 font-light leading-relaxed">
                {srv.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
