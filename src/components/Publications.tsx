import { motion } from 'motion/react';
import { siteConfig } from '../config';

const CLIENTS = [
  "PATAGONIA", "MONOCLE", "KINFOLK", "COQUI COQUI",
  "NYLON", "VOGUE", "THE NEW YORK TIMES", "GQ",
  "MR. PORTER", "BILLABONG", "LAND ROVER", "ELLE",
  "ANTHROPOLOGIE", "ESQUIRE", "THE RITZ CARLTON",
  "ROLLING STONE", "APPLE MUSIC", "ACADEMY AWARDS",
  "GESTALTEN", "BERGDORF GOODMAN", "CN TRAVELER"
];

interface ArticleData {
  publisher: string;
  title: string;
  excerpt: string;
  link: string;
}

const ARTICLES: ArticleData[] = [
  {
    publisher: "NYLON",
    title: "Hozier Entrevista",
    excerpt: 'Andrew "Hozier" Byrne está em seu momento. Ele se apresentou no Saturday Night Live, cantou com Annie Lennox no Grammys e foi indicado a Canção do Ano por seu hit "Take Me To Church". Esse single revelação, que conquistou platina quatro vezes...',
    link: "#"
  },
  {
    publisher: "ESQUIRE",
    title: "Damien Rice Entrevista",
    excerpt: "Após oito anos de silêncio, Damien Rice surge mais sincero e visceral do que nunca em seu novo lançamento, My Favorite Faded Fantasy, que sai esta semana. Os últimos anos foram, sem dúvida, um período de crescimento para o músico irlandês de 40 anos...",
    link: "#"
  },
  {
    publisher: "MONOCLE",
    title: "Iron & Wine Entrevista",
    excerpt: "No terraço coberto de folhagens do Hotel San José em Austin, o vocalista Sam Beam do Iron & Wine reflete sobre sua jornada musical, a evolução de sua sonoridade e os momentos de quietude que inspiram suas letras mais profundas.",
    link: "#"
  }
];

const ArticleCard = ({ article, index }: { key?: string | number, article: ArticleData, index: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    className="flex flex-col items-center text-center relative group"
  >
    {index > 0 && (
      <div className="absolute -left-8 md:-left-16 lg:-left-32 top-1/2 -translate-y-1/2 w-4 h-4 bg-ink rounded-full hidden lg:block" />
    )}
    
    <span className="font-sans text-[clamp(1.25rem,2vw,1.5rem)] tracking-[0.2em] font-light uppercase mb-3">
      {article.publisher}
    </span>
    <h3 className="font-serif text-[clamp(2rem,4vw,3rem)] font-normal mb-6">
      {article.title}
    </h3>
    <p className="font-sans text-[clamp(0.75rem,1.5vw,0.8125rem)] text-neutral-500 leading-[1.8] mb-8 font-light">
      {article.excerpt}
    </p>
    <a href={article.link} className="text-[10px] font-medium tracking-[0.2em] uppercase border-b border-ink/20 pb-1 hover:border-ink transition-colors">
      Ler Artigo
    </a>
  </motion.div>
);

export default function Publications() {
  return (
    <section id="publications" className="w-full flex flex-col lg:flex-row min-h-screen">
      {/* Left Side */}
      <div className="w-full lg:w-1/2 bg-surface-alt p-8 md:p-12 lg:p-24 2xl:p-32 3xl:p-48 flex flex-col justify-between text-ink min-h-[50vh] lg:min-h-screen">
        <div className="flex justify-between items-start">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-[clamp(3rem,6vw,6rem)] tracking-normal leading-[0.95] max-w-[80%]"
          >
            {siteConfig.firstName} {siteConfig.lastName}
          </motion.h2>
          <a href="#contact" className="text-[clamp(0.625rem,1vw,0.875rem)] font-medium tracking-[0.2em] uppercase mt-4 hover:opacity-60 transition-opacity">
            Contato
          </a>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 lg:mt-0"
        >
          <h3 className="text-[clamp(0.625rem,1vw,0.875rem)] font-medium tracking-[0.2em] uppercase mb-8">
            Clientes
          </h3>
          <p className="font-sans text-[clamp(1rem,2vw,1.25rem)] leading-relaxed uppercase tracking-wide opacity-80">
            {CLIENTS.join(" / ")}
          </p>
        </motion.div>
      </div>

      {/* Right Side */}
      <div className="w-full lg:w-1/2 bg-surface p-8 md:p-12 lg:p-24 2xl:p-32 3xl:p-48 flex flex-col relative min-h-[50vh] lg:min-h-screen">
        <div className="flex justify-start lg:justify-end mb-20 lg:mb-32">
          <span className="text-[clamp(0.625rem,1vw,0.875rem)] font-medium tracking-[0.2em] uppercase text-neutral-500">
            Publicações Selecionadas
          </span>
        </div>

        <div className="flex flex-col gap-24 max-w-md mx-auto w-full h-full justify-center pb-12 lg:pb-0">
          {ARTICLES.map((article, index) => (
            <ArticleCard key={index} article={article} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
