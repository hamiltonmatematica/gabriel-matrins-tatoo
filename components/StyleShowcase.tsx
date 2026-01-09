
import React from 'react';

const StyleShowcase: React.FC = () => {
  const styles = [
    { name: 'BLACKWORK', img: 'https://images.unsplash.com/photo-1590208607137-b9f0f9b6e82a?q=80&w=2070&auto=format&fit=crop', desc: 'Saturação máxima, contrastes agressivos e impacto visual imediato.' },
    { name: 'FINE LINE', img: 'https://images.unsplash.com/photo-1560707303-4e980ce876ad?q=80&w=1932&auto=format&fit=crop', desc: 'Elegância em cada traço. Onde o detalhe faz toda a diferença.' },
    { name: 'REALISMO', img: 'https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?q=80&w=2070&auto=format&fit=crop', desc: 'Trazendo fotografias e memórias para a realidade da pele.' },
  ];

  return (
    <div className="container mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {styles.map((style) => (
          <div key={style.name} className="group cursor-default">
            <div className="overflow-hidden mb-6 aspect-video grayscale group-hover:grayscale-0 transition-all duration-700">
              <img src={style.img} alt={style.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <h3 className="font-cinzel text-2xl mb-4 tracking-widest">{style.name}</h3>
            <p className="text-zinc-500 font-light text-sm leading-relaxed">{style.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StyleShowcase;
