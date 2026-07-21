import { motion } from 'motion/react';

interface ServiceData {
  id: number;
  title: string;
  description: string;
}

const SERVICES: ServiceData[] = [
  {
    id: 1,
    title: 'Editorial & Moda',
    description: 'Imagens de alto padrão com foco em narrativa, textura e luz arquitetônica. Feito sob medida para marcas e revistas que buscam uma estética cinematográfica.',
  },
  {
    id: 2,
    title: 'Casamentos & Elopements',
    description: 'Uma abordagem documental infundida com glamour editorial. Capturando emoções autênticas com uma estética atemporal.',
  },
  {
    id: 3,
    title: 'Entrega Digital Premium',
    description: 'Além das fotografias, cada cliente recebe um álbum digital exclusivo e protegido por senha — uma experiência moderna e imersiva.',
  }
];

const ServiceCard = ({ service, index }: { key?: string | number, service: ServiceData, index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, delay: index * 0.2, ease: [0.16, 1, 0.3, 1] }}
    className="group space-y-6 bg-surface p-10 border-t border-neutral-200/50 hover:border-ink/60 transition-colors duration-500"
  >
    <span className="font-serif italic text-[clamp(1.5rem,3vw,2.5rem)] text-neutral-400 group-hover:text-ink/60 transition-colors">0{index + 1}</span>
    <h3 className="font-serif text-[clamp(1.5rem,3vw,2.5rem)] text-ink leading-tight tracking-normal">{service.title}</h3>
    <p className="font-sans text-neutral-500 text-[clamp(0.875rem,1.5vw,1.125rem)] font-light leading-relaxed">
      {service.description}
    </p>
  </motion.div>
);

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 2xl:py-48 3xl:py-64 bg-surface-alt px-4 md:px-8 2xl:px-12 3xl:px-20 border-t border-neutral-200">
      <div className="max-w-[2560px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center md:text-left"
        >
          <h2 className="font-serif text-[clamp(2.5rem,6vw,6rem)] text-ink tracking-wide">Serviços e <span className="italic font-light text-neutral-500">Abordagem</span></h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 pt-12">
          {SERVICES.map((srv, idx) => (
            <ServiceCard key={srv.id} service={srv} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
