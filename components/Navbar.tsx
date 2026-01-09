
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#' },
    { name: 'Estilos', href: '#styles' },
    { name: 'Portfólio', href: '#portfolio' },
    { name: 'Consultor AI', href: '#ai-consultant' },
    { name: 'Agendar', href: '#booking' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-black/80 backdrop-blur-md py-4' : 'bg-transparent py-8'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#" className="font-cinzel text-2xl font-bold tracking-[0.2em] group">
          GAAB<span className="text-zinc-500 group-hover:text-white transition-colors duration-300">INK</span>
        </a>

        <ul className="hidden md:flex space-x-10 text-sm tracking-widest uppercase font-light">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a 
                href={link.href} 
                className="hover:text-zinc-400 transition-colors duration-300 relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>
          ))}
        </ul>

        <button className="hidden md:block border border-white/20 px-6 py-2 text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-500">
          Orçamento
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
