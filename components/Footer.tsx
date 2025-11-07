
import React from 'react';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark">
      <div className="container mx-auto px-6 py-8 flex flex-col items-center text-center text-brand-secondary text-sm">
        <Logo className="h-8 text-white mb-4" />
        <p className="mb-4 max-w-2xl mx-auto text-gray-400">
          Nos comprometemos con la privacidad de tus datos y el uso responsable de la Inteligencia Artificial. Los rangos de KPIs mostrados son estimaciones basadas en estudios de la industria y pueden variar según el proceso específico y la madurez tecnológica de cada organización.
        </p>
        <p className="text-gray-500">&copy; {new Date().getFullYear()} Flaptek. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;