
import React, { useState } from 'react';
import { TattooProject, TattooStyle } from '../types';

const projects: TattooProject[] = [
  { id: '1', title: 'Geometric Skull', category: TattooStyle.BLACKWORK, imageUrl: 'https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?q=80&w=2071&auto=format&fit=crop', description: 'Trabalho focado em linhas geométricas e sombreamento denso.' },
  { id: '2', title: 'Ethereal Eye', category: TattooStyle.REALISMO, imageUrl: 'https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?q=80&w=2070&auto=format&fit=crop', description: 'Realismo detalhado com foco na profundidade do olhar.' },
  { id: '3', title: 'Minimalist Rose', category: TattooStyle.FINE_LINE, imageUrl: 'https://images.unsplash.com/photo-1560707303-4e980ce876ad?q=80&w=1932&auto=format&fit=crop', description: 'Fine line técnica para um visual delicado e sofisticado.' },
  { id: '4', title: 'Cyberpunk Oni', category: TattooStyle.AUTORAL, imageUrl: 'https://images.unsplash.com/photo-1590208607137-b9f0f9b6e82a?q=80&w=2070&auto=format&fit=crop', description: 'Design autoral misturando elementos tradicionais e futuristas.' },
  { id: '5', title: 'Dark Forest', category: TattooStyle.BLACKWORK, imageUrl: 'https://images.unsplash.com/photo-1550537687-c91072c4792d?q=80&w=1974&auto=format&fit=crop', description: 'Cobertura total de braço com temática sombria.' },
  { id: '6', title: 'Anatomy Study', category: TattooStyle.REALISMO, imageUrl: 'https://images.unsplash.com/photo-1542385151-efd9000785a0?q=80&w=1978&auto=format&fit=crop', description: 'Estudo anatômico em preto e cinza.' },
];

const Portfolio: React.FC = () => {
  const [filter, setFilter] = useState<string>('All');

  const categories = ['All', ...Object.values(TattooStyle)];
  const filteredProjects = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return (
    <div className="container mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16">
        <div>
          <h2 className="font-cinzel text-4xl md:text-5xl mb-4 uppercase tracking-tighter">Obras Selecionadas</h2>
          <p className="text-zinc-500 max-w-md">Cada tatuagem é uma jornada única entre artista e cliente. Explore nossos estilos predominantes.</p>
        </div>
        
        <div className="flex flex-wrap gap-4 mt-8 md:mt-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`text-xs uppercase tracking-widest px-4 py-2 border transition-all duration-300 ${filter === cat ? 'border-white text-white' : 'border-zinc-800 text-zinc-500 hover:border-zinc-500'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project) => (
          <div key={project.id} className="group relative overflow-hidden aspect-[4/5] cursor-pointer">
            <img 
              src={project.imageUrl} 
              alt={project.title} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
              <span className="text-xs text-white/60 uppercase tracking-widest mb-2">{project.category}</span>
              <h3 className="text-2xl font-cinzel mb-2">{project.title}</h3>
              <p className="text-sm text-zinc-400 font-light">{project.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;
