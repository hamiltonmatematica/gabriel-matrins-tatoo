
import React from 'react';

interface HeroProps {
  scrollY: number;
}

const Hero: React.FC<HeroProps> = ({ scrollY }) => {
  return (
    <div className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background with Parallax */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center grayscale opacity-60 transition-transform duration-100 ease-out"
        style={{ 
          backgroundImage: 'url(https://images.unsplash.com/photo-1590208607137-b9f0f9b6e82a?q=80&w=2070&auto=format&fit=crop)',
          transform: `translateY(${scrollY * 0.4}px) scale(${1 + scrollY * 0.0005})`
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-[#050505]"></div>
      </div>

      <div className="relative z-10 text-center px-4">
        <h2 className="text-xs md:text-sm uppercase tracking-[0.6em] mb-6 text-zinc-400 font-light opacity-0 animate-[fadeIn_1s_ease-out_forwards]">
          Artist & Visionary
        </h2>
        <h1 className="font-cinzel text-6xl md:text-9xl mb-8 tracking-tighter opacity-0 animate-[fadeIn_1.5s_ease-out_0.3s_forwards]">
          TRANSFORME <br />
          <span className="italic font-playfair font-normal opacity-80">sua história</span>
        </h1>
        <p className="max-w-xl mx-auto text-zinc-400 text-lg md:text-xl font-light mb-12 opacity-0 animate-[fadeIn_1.5s_ease-out_0.6s_forwards]">
          Onde a precisão encontra o surrealismo. Elevando a arte da tatuagem a uma experiência visceral e eterna.
        </p>
        
        <div className="flex flex-col md:flex-row gap-6 justify-center opacity-0 animate-[fadeIn_1.5s_ease-out_0.9s_forwards]">
          <a href="#portfolio" className="bg-white text-black px-10 py-4 text-sm font-semibold uppercase tracking-widest hover:bg-zinc-200 transition-all duration-300">
            Ver Galeria
          </a>
          <a href="#ai-consultant" className="border border-white/20 px-10 py-4 text-sm font-semibold uppercase tracking-widest hover:border-white transition-all duration-300">
            Consultoria AI
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-40">
        <div className="w-[1px] h-12 bg-white"></div>
      </div>
      
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default Hero;
