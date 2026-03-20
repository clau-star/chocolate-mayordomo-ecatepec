import React from 'react';

interface HeroProps {
  setActiveSection: (section: string) => void;
}

const Hero: React.FC<HeroProps> = ({ setActiveSection }) => {
  return (
    <section
      className="relative h-screen bg-cover bg-center flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: 'linear-gradient(135deg, rgba(61, 31, 8, 0.7) 0%, rgba(184, 114, 31, 0.6) 100%), url("https://images.unsplash.com/photo-1599599810694-b5ac4dd64e90?w=1200&h=800&fit=crop")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-oaxaca-cream opacity-30"></div>
      
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <h1 className="hero-title mb-6">
          El Sabor Auténtico de Oaxaca
        </h1>
        <p className="text-xl md:text-2xl mb-8 font-light">
          Chocolate artesanal, moliendas tradicionales y el mejor cacao 100% natural
        </p>
        
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <button
            onClick={() => setActiveSection('gallery')}
            className="btn-primary"
          >
            Ver Galería
          </button>
          <button
            onClick={() => setActiveSection('contact')}
            className="btn-secondary"
          >
            Contáctanos
          </button>
        </div>

        <div className="mt-12 grid grid-cols-3 gap-8 text-center">
          <div>
            <p className="text-4xl font-bold text-oaxaca-gold">1,100+</p>
            <p className="text-sm mt-2">Clientes Satisfechos</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-oaxaca-gold">100%</p>
            <p className="text-sm mt-2">Cacao Natural</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-oaxaca-gold">370</p>
            <p className="text-sm mt-2">Visitas Mensuales</p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
