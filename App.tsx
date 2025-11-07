
import React, { useState, useRef, useEffect } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ProblemSection from './components/ProblemSection';
import MethodologySection from './components/MethodologySection';
import UseCasesSection from './components/UseCasesSection';
import CtaSection from './components/CtaSection';
import Footer from './components/Footer';

// A simple Icon component using lucide-react (via CDN)
const Icon = ({ name, className }: { name: string; className?: string }) => {
  return <i data-lucide={name} className={className}></i>;
};

// This is a workaround for lucide icons loaded from CDN to be re-rendered on component updates
const useLucide = () => {
    useEffect(() => {
        // @ts-ignore
        if (window.lucide) {
            // @ts-ignore
            window.lucide.createIcons();
        }
    });
};

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('inicio');
  const sections = {
    inicio: useRef<HTMLDivElement>(null),
    desafio: useRef<HTMLDivElement>(null),
    metodologia: useRef<HTMLDivElement>(null),
    casos_de_uso: useRef<HTMLDivElement>(null),
    contacto: useRef<HTMLDivElement>(null),
  };

  useLucide();

  const handleNavClick = (section: string) => {
    setActiveSection(section);
    // @ts-ignore
    sections[section].current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  const handleDownloadPdf = () => {
    // @ts-ignore
    const { jsPDF } = window.jspdf;
    const mainContent = document.getElementById('main-content');
    if (mainContent) {
      // @ts-ignore
      window.html2canvas(mainContent, { 
        scale: 2,
        backgroundColor: '#FFFFFF', // Set light background for PDF
       }).then((canvas) => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        const canvasWidth = canvas.width;
        const canvasHeight = canvas.height;
        const ratio = canvasWidth / canvasHeight;
        const imgHeight = pdfWidth / ratio;
        let heightLeft = imgHeight;
        let position = 0;

        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, imgHeight);
        heightLeft -= pdfHeight;

        while (heightLeft > 0) {
          position = position - pdfHeight;
          pdf.addPage();
          pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
          heightLeft -= pdfHeight;
        }
        pdf.save('Flaptek_Propuesta_Automatizacion_IA.pdf');
      });
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: "-100px 0px -100px 0px" }
    );

    Object.values(sections).forEach((ref) => {
      if (ref.current) {
        observer.observe(ref.current);
      }
    });

    return () => {
      Object.values(sections).forEach((ref) => {
        if (ref.current) {
          observer.unobserve(ref.current);
        }
      });
    };
  }, [sections]);

  return (
    <div className="bg-brand-light text-brand-primary font-sans leading-relaxed">
      <Header 
        navItems={Object.keys(sections)} 
        activeSection={activeSection} 
        onNavClick={handleNavClick} 
        onDownloadPdf={handleDownloadPdf}
      />
      <main id="main-content">
        <div id="inicio" ref={sections.inicio}><HeroSection onCtaClick={() => handleNavClick('contacto')} /></div>
        <div id="desafio" ref={sections.desafio}><ProblemSection /></div>
        <div id="metodologia" ref={sections.metodologia}><MethodologySection /></div>
        <div id="casos_de_uso" ref={sections.casos_de_uso}><UseCasesSection /></div>
        <div id="contacto" ref={sections.contacto}><CtaSection /></div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
