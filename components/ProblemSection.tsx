
import React from 'react';

const painPoints = [
  { icon: 'repeat', text: 'Tareas manuales que se roban el tiempo de tu equipo más valioso.' },
  { icon: 'alert-triangle', text: 'Errores humanos que cuestan dinero y dañan la reputación.' },
  { icon: 'traffic-cone', text: 'Procesos lentos que frenan la capacidad de respuesta de tu negocio.' },
  { icon: 'users', text: 'Clientes esperando mientras los equipos luchan con sistemas internos.' },
  { icon: 'trending-down', text: 'Oportunidades de crecimiento perdidas por falta de agilidad.' },
  { icon: 'file-x-2', text: 'Decisiones tomadas a ciegas por falta de datos claros y en tiempo real.' }
];

const iconColors = [
    { bg: 'bg-brand-accent-light', text: 'text-brand-accent' },
    { bg: 'bg-brand-violet-light', text: 'text-brand-violet' },
    { bg: 'bg-brand-yellow-light', text: 'text-brand-yellow' },
];

const ProblemSection: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-primary">
            Liberá a tu equipo de las tareas repetitivas
          </h2>
          <p className="mt-4 text-lg text-brand-secondary">
            Los procesos manuales no solo son lentos, son un freno para la innovación. Identificarlos y automatizarlos es el primer paso para escalar de verdad.
          </p>
        </div>
        
        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {painPoints.map((point, index) => {
            const color = iconColors[index % iconColors.length];
            return (
                <div key={index} className="bg-white p-6 rounded-xl flex items-start space-x-4 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl border border-gray-200/80">
                <div className={`${color.bg} p-3 rounded-full flex-shrink-0`}>
                    <i data-lucide={point.icon} className={`w-6 h-6 ${color.text}`}></i>
                </div>
                <p className="text-brand-secondary font-medium pt-1">{point.text}</p>
                </div>
            )
          })}
        </div>

        <div className="mt-20 max-w-4xl mx-auto bg-brand-light text-brand-primary p-8 rounded-2xl shadow-sm text-center border border-gray-200/60">
          <i data-lucide="quote" className="w-10 h-10 text-brand-accent mx-auto mb-4"></i>
          <p className="text-xl md:text-2xl italic leading-relaxed text-brand-primary">
            "Combinando IA y automatización, la productividad puede crecer hasta un 3.4% más cada año."
          </p>
          <p className="mt-4 text-sm font-semibold tracking-wider text-brand-accent/80">
            — McKinsey & Company
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
