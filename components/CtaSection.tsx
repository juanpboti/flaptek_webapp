import React from 'react';

const CtaSection: React.FC = () => {
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        alert("¡Gracias por tu interés! Nos pondremos en contacto contigo a la brevedad para coordinar tu diagnóstico.");
        e.currentTarget.reset();
    };

    return (
        <section className="py-20 md:py-32 bg-brand-dark text-white">
            <div className="container mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold">¿Listo para empezar a transformar tu negocio?</h2>
                        <p className="mt-4 text-lg text-gray-300">
                            Automatizá lo repetitivo y enfocate en el crecimiento.
                        </p>
                        <div className="mt-10 space-y-6">
                             <div className="flex items-center space-x-4">
                                <div className="bg-brand-accent flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center">
                                    <i data-lucide="calendar-check" className="w-6 h-6 text-white"></i>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-lg">Agenda una reunión de diagnostico</h4>
                                </div>
                            </div>
                            <div className="flex items-center space-x-4">
                                <div className="bg-brand-violet flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center">
                                    <i data-lucide="drafting-compass" className="w-6 h-6 text-white"></i>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-lg">Enfocamos y diseñamos la solución</h4>
                                </div>
                            </div>
                             <div className="flex items-center space-x-4">
                                <div className="bg-brand-yellow flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center">
                                    <i data-lucide="gauge-circle" className="w-6 h-6 text-white"></i>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-lg">Implementamos y medimos</h4>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-white text-brand-primary p-8 rounded-2xl shadow-2xl">
                        <h3 className="text-2xl font-bold mb-6">Inicia tu diagnóstico aquí</h3>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <input type="text" placeholder="Nombre y Apellido" required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-accent focus:outline-none"/>
                            <input type="email" placeholder="Email corporativo" required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-accent focus:outline-none"/>
                            <input type="text" placeholder="Empresa" required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-accent focus:outline-none"/>
                            <textarea placeholder="¿Cuál es tu mayor desafío operativo hoy?" rows={3} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-accent focus:outline-none"></textarea>
                            <button type="submit" className="w-full bg-brand-accent text-white font-bold py-4 px-6 rounded-lg hover:opacity-90 transition-all text-lg transform hover:scale-105">
                                Contactanos
                            </button>
                             <p className="text-xs text-gray-500 text-center pt-2">Nos pondremos en contacto a la brevedad. ¡Gracias!</p>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CtaSection;