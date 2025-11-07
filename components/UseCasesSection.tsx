
import React from 'react';

const useCases = [
  {
    category: "Administración y Finanzas",
    icon: "archive",
    examples: ["Facturas que se procesan solas", "Conciliaciones sin errores", "Gestión de proveedores 24/7", "Cierres contables más rápidos"]
  },
  {
    category: "Ventas y Marketing",
    icon: "trending-up",
    examples: ["Asignación de leads al instante", "Propuestas comerciales en minutos", "Reportes de campaña automáticos", "Segmentación precisa de clientes"]
  },
  {
    category: "Atención al Cliente",
    icon: "message-circle",
    examples: ["Clasificación automática de tickets", "Respuestas instantáneas a dudas frecuentes", "Resúmenes de casos para agentes", "Alertas de clientes en riesgo"]
  },
  {
    category: "Operaciones y TI",
    icon: "database",
    examples: ["Integración entre sistemas sin código", "Monitoreo y alertas inteligentes", "Gestión de altas y bajas de usuarios", "Generación de reportes de sistema"]
  }
];

const iconColors = [
    { bg: 'bg-brand-accent-light', text: 'text-brand-accent' },
    { bg: 'bg-brand-violet-light', text: 'text-brand-violet' },
    { bg: 'bg-brand-yellow-light', text: 'text-brand-yellow' },
    { bg: 'bg-gray-200', text: 'text-brand-primary' },
];

const UseCasesSection: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-brand-light">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-primary">Un mundo de oportunidades para cada área</h2>
          <p className="mt-4 text-lg text-brand-secondary">
            La automatización inteligente no es solo para un departamento. Es una forma de potenciar a toda la organización.
          </p>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {useCases.map((useCase, index) => {
            const color = iconColors[index % iconColors.length];
            return (
                <div key={index} className="bg-white p-8 rounded-2xl flex flex-col text-center items-center shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-gray-200/80">
                <div className={`${color.bg} p-4 rounded-full mb-6`}>
                    <i data-lucide={useCase.icon} className={`w-8 h-8 ${color.text}`}></i>
                </div>
                <h3 className="text-xl font-bold text-brand-primary mb-4">{useCase.category}</h3>
                <ul className="space-y-2 text-brand-secondary">
                    {useCase.examples.map(example => (
                    <li key={example} className="flex items-center text-left">
                        <i data-lucide="check" className="w-4 h-4 mr-3 text-brand-accent flex-shrink-0"></i>
                        <span>{example}</span>
                    </li>
                    ))}
                </ul>
                </div>
            )
          })}
        </div>
      </div>
    </section>
  );
};

export default UseCasesSection;