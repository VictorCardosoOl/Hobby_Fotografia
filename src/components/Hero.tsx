import { siteConfig } from '../config';

export default function Hero() {
  return (
    <section className="h-screen w-full flex flex-col md:flex-row overflow-hidden border-t-[4px] border-[#D35400]">
      
      {/* Left Column (50%) */}
      <div className="w-full md:w-1/2 h-full bg-[#D8D6CF] flex flex-col justify-between border-r border-ink/10 relative pt-24 md:pt-32">
        <div className="p-4 md:px-8 font-serif italic text-xl text-ink">
          About
        </div>
        
        <div className="relative w-full px-4 md:px-8 pb-4">
          <h1 className="font-serif text-[15vw] md:text-[7vw] leading-[0.8] tracking-tighter text-ink flex flex-wrap md:flex-nowrap items-end -ml-1">
            <span>{siteConfig.firstName}</span>
            <span className="font-light">{siteConfig.lastName}</span>
          </h1>
          <div className="absolute bottom-6 left-8 text-white font-bold font-sans text-xl md:text-3xl tracking-widest drop-shadow-sm">
            WEBSITE
          </div>
        </div>
      </div>

      {/* Middle Column (33.3%) */}
      <div className="w-full md:w-1/3 h-full bg-[#E5E3DB] flex flex-col border-r border-ink/10 pt-20 md:pt-28">
        <div className="p-4 md:px-6 text-[10px] uppercase tracking-widest text-ink font-sans border-b border-ink/10">
          Featured Project
        </div>
        
        <div className="p-4 md:px-6 pt-6 pb-6">
          <h2 className="text-2xl md:text-3xl font-sans text-ink tracking-tight mb-1">Visual Identity</h2>
          <p className="text-2xl md:text-3xl font-serif italic text-ink/70">House of Honey</p>
        </div>
        
        <div className="flex-grow w-full px-4 md:px-6 pb-4 overflow-hidden">
          <img
            src="/hero_mid.png"
            alt="Featured project"
            className="w-full h-full object-cover object-center mix-blend-luminosity hover:mix-blend-normal transition-all duration-700 opacity-90 shadow-sm"
          />
        </div>
        
        <div className="px-4 md:px-6 pb-2 flex justify-between items-start text-[9px] uppercase font-sans text-ink/60">
          <span>Creative Direction, Photography and Styling</span>
          <span>BUCK</span>
        </div>
        
        <div className="px-4 md:px-6 pb-8">
          <p className="text-[11px] text-ink/80 leading-relaxed font-sans text-justify">
            While at BUCK, Emily, alongside an amazing team, worked with California-based interior design studio House of Honey to elevate their identity crafting a visual world that felt inviting and bold while celebrating their love of art, fashion, and vintage interiors.
          </p>
        </div>
      </div>

      {/* Right Column (16.6%) */}
      <div className="hidden md:flex w-1/6 h-full flex-col bg-ink pt-20 md:pt-28 bg-[#E5E3DB]">
        <div className="h-1/3 w-full border-b border-ink/10 relative overflow-hidden group">
          <div className="absolute top-2 left-2 z-10 text-[9px] uppercase tracking-widest text-ink/50 font-bold bg-white/50 px-2 py-1 rounded-sm backdrop-blur-sm">
            Image Archive
          </div>
          <img
             src="/hero_right_1.png"
             alt="Gallery 1"
             className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        </div>
        
        <div className="h-1/3 w-full border-b border-ink/10 relative overflow-hidden group">
          <img
             src="/hero_right_2.png"
             alt="Gallery 2"
             className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        </div>
        
        <div className="h-1/3 w-full relative overflow-hidden group">
           <img
             src="/hero_right_3.png"
             alt="Gallery 3"
             className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        </div>
      </div>
      
    </section>
  );
}
