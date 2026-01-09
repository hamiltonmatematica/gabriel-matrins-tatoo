
import React from 'react';

const BookingForm: React.FC = () => {
  return (
    <div className="container mx-auto flex flex-col lg:flex-row gap-16">
      <div className="lg:w-1/3">
        <h2 className="font-cinzel text-4xl md:text-5xl mb-8 leading-tight">INICIE SUA <br />TRANSFORMAÇÃO</h2>
        <p className="text-zinc-400 font-light mb-12">
          Agendamentos são feitos exclusivamente após consulta. Preencha o formulário para iniciarmos o processo de curadoria da sua arte.
        </p>
        
        <div className="space-y-6">
          <div>
            <span className="block text-xs uppercase tracking-widest text-zinc-500 mb-2">Localização</span>
            <p className="font-medium">São Paulo, Brasil - Studio Privativo</p>
          </div>
          <div>
            <span className="block text-xs uppercase tracking-widest text-zinc-500 mb-2">E-mail</span>
            <p className="font-medium">contato@gaabink.com.br</p>
          </div>
          <div>
            <span className="block text-xs uppercase tracking-widest text-zinc-500 mb-2">Instagram</span>
            <p className="font-medium">@gaabink</p>
          </div>
        </div>
      </div>

      <div className="lg:w-2/3 glass-card p-10 rounded-2xl">
        <form className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-zinc-500">Nome Completo</label>
            <input type="text" className="w-full bg-transparent border-b border-zinc-800 py-3 focus:border-white outline-none transition-colors" placeholder="John Doe" />
          </div>
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-zinc-500">WhatsApp / Celular</label>
            <input type="tel" className="w-full bg-transparent border-b border-zinc-800 py-3 focus:border-white outline-none transition-colors" placeholder="+55 11 99999-9999" />
          </div>
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-zinc-500">Estilo Desejado</label>
            <select className="w-full bg-transparent border-b border-zinc-800 py-3 focus:border-white outline-none transition-colors appearance-none">
              <option className="bg-zinc-950">Blackwork</option>
              <option className="bg-zinc-950">Fine Line</option>
              <option className="bg-zinc-950">Realismo</option>
              <option className="bg-zinc-950">Outro</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-zinc-500">Local do Corpo</label>
            <input type="text" className="w-full bg-transparent border-b border-zinc-800 py-3 focus:border-white outline-none transition-colors" placeholder="Ex: Antebraço, Costas..." />
          </div>
          <div className="md:col-span-2 space-y-2">
            <label className="text-xs uppercase tracking-widest text-zinc-500">Descrição da Ideia</label>
            <textarea rows={4} className="w-full bg-transparent border-b border-zinc-800 py-3 focus:border-white outline-none transition-colors resize-none" placeholder="Conte-nos brevemente o que você imagina..."></textarea>
          </div>
          
          <div className="md:col-span-2 pt-6">
            <button type="button" className="w-full bg-white text-black py-5 uppercase tracking-[0.3em] font-bold text-sm hover:bg-zinc-200 transition-all duration-300">
              Enviar Solicitação
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingForm;
