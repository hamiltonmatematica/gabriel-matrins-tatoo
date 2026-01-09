
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import AIConsultant from './components/AIConsultant';
import StyleShowcase from './components/StyleShowcase';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Navbar />
      
      <main>
        <Hero scrollY={scrollY} />
        
        <section id="styles" className="py-24 px-6 md:px-12 bg-zinc-950">
          <StyleShowcase />
        </section>

        <section id="portfolio" className="py-24 px-6 md:px-12 bg-black">
          <Portfolio />
        </section>

        <section id="ai-consultant" className="py-24 px-6 md:px-12 bg-zinc-950 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white rounded-full blur-[160px]"></div>
          </div>
          <AIConsultant />
        </section>

        <section id="booking" className="py-24 px-6 md:px-12 bg-black border-t border-zinc-800">
          <BookingForm />
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;
