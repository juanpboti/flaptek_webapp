
import React from 'react';

const methodologySteps = [
  {
    step: "01",
    title: "Descubrimiento",
    frameworks: ["BPM/Lean", "Entrevistas", "Mapa AS-IS"],
    description: "Inventariamos tareas, decisiones y datos; detectamos automatizables y quick wins."
  },
  {
    step: "02",
    title: "Priorización",
    frameworks: ["Lean Prioritization", "Matriz Impacto x Complejidad"],
    description: "Atacamos primero lo de alto impacto y baja fricción."
  },
  {
    step: "03",
    title: "Diseño de Solución",
    frameworks: ["CRISP-DM/AI", "Arquitectura ligera", "Seguridad & Gobernanza"],
    description: "Definimos flujos (inputs → procesamiento → outputs), RPA/API/Agente IA/RAG, y mediciones."
  },
  {
    step: "04",
    title: "Ejecución & Escalado",
    frameworks: ["Piloto ágil", "Mejora continua"],
    description: "Pilotamos, medimos KPIs, documentamos, y escalamos vía ‘roadmap’ y ‘runbook’."
  }
];

const MethodologySection: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-brand-light">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-primary">
            Nuestra Metodología en 4 Pasos
          </h2>
          <p className="mt-4 text-lg text-brand-secondary">
            Un enfoque estructurado y ágil para garantizar resultados rápidos, medibles y escalables.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-8">
          {methodologySteps.map((item, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200/80 transform hover:-translate-y-2 transition-transform duration-300">
              <div className="flex items-start justify-between">
                <h3 className="text-2xl font-bold text-brand-primary mb-3">{item.title}</h3>
                <span className="text-5xl font-bold text-brand-accent/10 leading-none">{item.step}</span>
              </div>
              <div className="flex flex-wrap gap-2 mb-4">
                {item.frameworks.map(fw => (
                  <span key={fw} className="bg-gray-100 text-gray-700 text-xs font-medium px-3 py-1 rounded-full">{fw}</span>
                ))}
              </div>
              <p className="text-brand-secondary">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white border-t border-gray-200/80 rounded-lg p-6 max-w-4xl mx-auto">
            <h4 className="font-semibold text-brand-primary mb-2">Micro-glosario:</h4>
            <p className="text-sm text-brand-secondary leading-relaxed">
                <span className="font-semibold">BPM:</span> modelado de procesos; <span className="font-semibold">Lean:</span> eliminar desperdicios; <span className="font-semibold">CRISP-DM/AI:</span> ciclo para proyectos de datos/IA; <span className="font-semibold">RPA:</span> robots de software para tareas repetitivas; <span className="font-semibold">RAG:</span> IA que consulta tu base de conocimiento.
            </p>
        </div>
      </div>
    </section>
  );
};

export default MethodologySection;
