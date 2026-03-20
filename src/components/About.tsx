import React from 'react';

const About: React.FC = () => {
  const features = [
    {
      title: 'Molienda Tradicional',
      description: 'Proceso artesanal de molienda de cacao 100% natural, sin aditivos',
      icon: '🌾',
    },
    {
      title: 'Productos Oaxaqueños',
      description: 'Auténticos sabores de Oaxaca: chocolate, mole, pan y más',
      icon: '🍫',
    },
    {
      title: 'Calidad Premium',
      description: 'Ingredientes seleccionados y proceso de elaboración riguroso',
      icon: '⭐',
    },
    {
      title: 'Entrega Rápida',
      description: 'Servicio a domicilio disponible en Ecatepec',
      icon: '🚚',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title">Sobre Nosotros</h2>
          <p className="text-gray-600 mt-8 text-lg max-w-2xl mx-auto">
            Chocolate Mayordomo Ecatepec es tu puerta de entrada a los auténticos sabores de Oaxaca. 
            Con más de 60 años de tradición familiar, traemos la excelencia del chocolate oaxaqueño a tu mesa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <div key={index} className="card p-8 text-center">
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-3 text-chocolate-900">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1599599810694-b5ac4dd64e90?w=500&h=500&fit=crop"
              alt="Chocolate Mayordomo"
              className="rounded-lg shadow-lg w-full"
            />
          </div>
          <div>
            <h3 className="text-3xl font-bold mb-6 text-chocolate-900">Nuestra Historia</h3>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Originarios de Tlacolula, Oaxaca, los hermanos Mayordomo fundaron esta empresa familiar 
              en 1956 con la misión de compartir los auténticos sabores de Oaxaca con el mundo.
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Hoy, con sucursales en la Ciudad de México y Ecatepec, continuamos la tradición de 
              elaborar chocolate artesanal con los mejores ingredientes naturales.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Cada taza de chocolate Mayordomo es un viaje sensorial a Oaxaca, donde la tradición 
              y la calidad se encuentran en cada sorbo.
            </p>
            <div className="mt-8 flex gap-4">
              <div>
                <p className="text-3xl font-bold text-chocolate-600">1956</p>
                <p className="text-sm text-gray-600">Año de Fundación</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-chocolate-600">60+</p>
                <p className="text-sm text-gray-600">Años de Tradición</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-chocolate-600">100%</p>
                <p className="text-sm text-gray-600">Natural</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 bg-gradient-to-r from-chocolate-600 to-chocolate-800 rounded-lg p-12 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Nuestro Compromiso</h3>
          <p className="text-lg leading-relaxed">
            Nos comprometemos a ofrecer productos de la más alta calidad, elaborados con ingredientes 
            100% naturales y siguiendo las tradiciones oaxaqueñas más auténticas. Tu satisfacción es nuestra prioridad.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
