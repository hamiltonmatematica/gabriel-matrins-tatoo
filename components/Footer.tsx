
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-20 px-6 border-t border-zinc-900">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="text-center md:text-left">
          <h3 className="font-cinzel text-3xl mb-2 tracking-widest">GAABINK</h3>
          <p className="text-zinc-500 text-sm font-light">Fine Art & Custom Tattoos.</p>
        </div>

        <div className="flex space-x-8 text-xs uppercase tracking-widest text-zinc-400">
          <a href="#" className="hover:text-white transition-colors">Instagram</a>
          <a href="#" className="hover:text-white transition-colors">Behance</a>
          <a href="#" className="hover:text-white transition-colors">WhatsApp</a>
        </div>

        <div className="text-zinc-600 text-[10px] uppercase tracking-widest text-center md:text-right leading-relaxed">
          &copy; {new Date().getFullYear()} GAABINK TATTOO STUDIO. <br />
          DESENVOLVIDO PARA A ELITE DA ARTE.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
