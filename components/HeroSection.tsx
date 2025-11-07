
import React from 'react';

const HeroSection: React.FC<{ onCtaClick: () => void }> = ({ onCtaClick }) => {
  return (
    <section className="bg-brand-dark min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] bg-[radial-gradient(circle,rgba(13,105,242,0.2)_0%,transparent_50%)]"></div>

      <div className="container mx-auto px-6 py-16 text-center relative z-10">
          <div className="animate-fade-in-up max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Revolucioná tu empresa
            </h1>
            <p className="mt-6 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
              Automatizamos procesos e implementamos IA para hacer más eficiente tu operación y así generar impacto real y medible en semanas.
            </p>
            <div className="mt-10 flex justify-center">
              <button onClick={onCtaClick} className="bg-brand-accent text-white font-bold px-8 py-4 rounded-lg text-lg hover:bg-blue-500 transition-all transform hover:scale-105 shadow-lg shadow-brand-accent/30">
                Empezar ahora
              </button>
            </div>
          </div>
      </div>
    </section>
  );
};

export default HeroSection;
