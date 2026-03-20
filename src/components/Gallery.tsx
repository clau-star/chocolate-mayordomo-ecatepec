import React from 'react';

const Gallery: React.FC = () => {
  const galleryItems = [
    {
      id: 1,
      title: 'Chocolate Artesanal',
      category: 'Productos',
      image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd64e90?w=400&h=400&fit=crop',
      description: 'Chocolate puro elaborado con cacao 100% natural',
    },
    {
      id: 2,
      title: 'Molienda Tradicional',
      category: 'Proceso',
      image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd64e90?w=400&h=400&fit=crop',
      description: 'Proceso artesanal de molienda del grano de cacao',
    },
    {
      id: 3,
      title: 'Tienda Ecatepec',
      category: 'Local',
      image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd64e90?w=400&h=400&fit=crop',
      description: 'Nuestro local en Ecatepec de Morelos',
    },
    {
      id: 4,
      title: 'Chocolate Caliente',
      category: 'Bebidas',
      image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd64e90?w=400&h=400&fit=crop',
      description: 'Delicioso chocolate caliente preparado al momento',
    },
    {
      id: 5,
      title: 'Pan Tradicional',
      category: 'Panadería',
      image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd64e90?w=400&h=400&fit=crop',
      description: 'Pan fresco elaborado diariamente',
    },
    {
      id: 6,
      title: 'Mole Oaxaqueño',
      category: 'Productos',
      image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd64e90?w=400&h=400&fit=crop',
      description: 'Auténtico mole oaxaqueño listo para servir',
    },
    {
      id: 7,
      title: 'Cacao Natural',
      category: 'Ingredientes',
      image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd64e90?w=400&h=400&fit=crop',
      description: 'Cacao natural sin procesar',
    },
    {
      id: 8,
      title: 'Combos Especiales',
      category: 'Promociones',
      image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd64e90?w=400&h=400&fit=crop',
      description: 'Paquetes especiales con descuentos',
    },
  ];

  const [selectedCategory, setSelectedCategory] = React.useState('Todos');

  const categories = ['Todos', ...new Set(galleryItems.map(item => item.category))];

  const filteredItems = selectedCategory === 'Todos'
    ? galleryItems
    : galleryItems.filter(item => item.category === selectedCategory);

  return (
    <section className="py-20 bg-oaxaca-cream">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="section-title">Galería</h2>
          <p className="text-gray-600 mt-4">Conoce nuestros productos y servicios</p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                selectedCategory === category
                  ? 'bg-chocolate-600 text-white shadow-lg'
                  : 'bg-white text-chocolate-600 border-2 border-chocolate-600 hover:bg-chocolate-50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map(item => (
            <div key={item.id} className="gallery-item h-64 cursor-pointer">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
              />
              <div className="gallery-overlay">
                <div className="text-center text-white">
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-sm">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Products Section */}
        <div className="mt-20 pt-12 border-t-2 border-chocolate-200">
          <h3 className="text-3xl font-bold text-center mb-12 text-chocolate-900">Nuestros Productos</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Molienda de Cacao',
                price: '$470',
                description: 'Cacao natural 1 kg, Canela 50 gr, Azúcar 2 kg. Rinde 3 kg',
                features: ['100% Natural', 'Sin aditivos', 'Tradicional'],
              },
              {
                name: 'Chocolate Artesanal',
                price: 'Consultar',
                description: 'Chocolate puro elaborado con nuestro cacao seleccionado',
                features: ['Cacao Premium', 'Receta Tradicional', 'Artesanal'],
              },
              {
                name: 'Combo Especial',
                price: '$1,142',
                description: 'Paquete completo con chocolate, mole y pan',
                features: ['Mejor Precio', 'Variedad', 'Promoción'],
              },
            ].map((product, index) => (
              <div key={index} className="card p-8">
                <h4 className="text-xl font-bold mb-2 text-chocolate-900">{product.name}</h4>
                <p className="text-2xl font-bold text-chocolate-600 mb-4">{product.price}</p>
                <p className="text-gray-600 mb-6">{product.description}</p>
                <div className="space-y-2 mb-6">
                  {product.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className="text-chocolate-600">✓</span>
                      <span className="text-sm text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>
                <button className="btn-primary w-full">Más Información</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
