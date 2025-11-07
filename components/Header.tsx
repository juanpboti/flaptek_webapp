
import React, { useState, useEffect } from 'react';
import Logo from './Logo';

interface HeaderProps {
  navItems: string[];
  activeSection: string;
  onNavClick: (section: string) => void;
  onDownloadPdf: () => void;
}

const Header: React.FC<HeaderProps> = ({ navItems, activeSection, onNavClick, onDownloadPdf }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = navItems.map(item => (
      <a
          key={item}
          href={`#${item}`}
          onClick={(e) => {
              e.preventDefault();
              onNavClick(item);
              setIsMenuOpen(false);
          }}
          className={`capitalize text-base font-medium transition-colors duration-300 ${
              activeSection === item ? 'text-brand-accent' : 'text-brand-primary hover:text-brand-accent'
          }`}
      >
          {item.replace(/_/g, ' ')}
      </a>
  ));

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 shadow-md backdrop-blur-md' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#inicio" onClick={(e) => { e.preventDefault(); onNavClick('inicio'); }} aria-label="Volver al inicio">
          <Logo className={`h-7 transition-colors duration-300 ${activeSection === 'inicio' && !isScrolled ? 'text-white' : 'text-brand-primary'}`} />
        </a>
        
        <nav className="hidden lg:flex items-center space-x-8">
          {navLinks.map(item => (
              <a
                  key={item.key}
                  href={`#${item.key}`}
                  onClick={item.props.onClick}
                  className={`capitalize text-base font-medium transition-colors duration-300 ${
                    activeSection === item.key ? 'text-brand-accent' : (activeSection === 'inicio' && !isScrolled ? 'text-gray-200 hover:text-white' : 'text-brand-primary hover:text-brand-accent')
                  }`}
              >
                  {item.props.children}
              </a>
          ))}
        </nav>
        
        <div className="hidden lg:flex items-center space-x-4">
          <button onClick={onDownloadPdf} className={`p-2 rounded-full transition-colors ${activeSection === 'inicio' && !isScrolled ? 'text-gray-300 hover:text-white hover:bg-white/10' : 'text-brand-secondary hover:text-brand-primary hover:bg-gray-200/50'}`} aria-label="Descargar propuesta en PDF">
            <i data-lucide="download" className="w-5 h-5"></i>
          </button>
          <button onClick={() => onNavClick('contacto')} className="bg-brand-accent text-white font-bold px-6 py-2.5 rounded-lg text-sm hover:bg-blue-500 transition-all transform hover:scale-105 shadow-sm">
            Agendar diagnóstico
          </button>
        </div>

        <div className="lg:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className={activeSection === 'inicio' && !isScrolled ? 'text-white' : 'text-brand-primary'} aria-label="Abrir menú">
            <i data-lucide={isMenuOpen ? 'x' : 'menu'} className="w-6 h-6"></i>
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white shadow-lg absolute top-full left-0 right-0 border-t border-gray-200">
          <div className="flex flex-col items-center space-y-6 p-6">
            {navLinks.map(item => (
                <a
                  key={item.key}
                  href={`#${item.key}`}
                  onClick={item.props.onClick}
                  className={`capitalize text-base font-medium transition-colors duration-300 ${
                    activeSection === item.key ? 'text-brand-accent' : 'text-brand-primary hover:text-brand-accent'
                  }`}
              >
                  {item.props.children}
              </a>
            ))}
            <button onClick={() => { onDownloadPdf(); setIsMenuOpen(false); }} className="flex items-center space-x-2 text-brand-secondary font-medium">
              <i data-lucide="download" className="w-5 h-5"></i>
              <span>Descargar Propuesta</span>
            </button>
            <button onClick={() => { onNavClick('contacto'); setIsMenuOpen(false); }} className="w-full bg-brand-accent text-white font-bold px-6 py-3 rounded-lg text-base">
              Agendar diagnóstico
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
