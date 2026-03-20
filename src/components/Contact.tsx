import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí se enviaría el formulario a un servidor
    console.log('Formulario enviado:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title">Contacto</h2>
          <p className="text-gray-600 mt-4">¿Preguntas? Nos encantaría escucharte</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-8">
            <div className="card p-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-chocolate-100 rounded-full flex items-center justify-center">
                  <span className="text-2xl">📍</span>
                </div>
                <h3 className="text-xl font-bold text-chocolate-900">Dirección</h3>
              </div>
              <p className="text-gray-600">
                Av. Morelos #155, San Cristóbal Centro<br />
                Ecatepec de Morelos, Estado de México
              </p>
            </div>

            <div className="card p-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-chocolate-100 rounded-full flex items-center justify-center">
                  <span className="text-2xl">📞</span>
                </div>
                <h3 className="text-xl font-bold text-chocolate-900">Teléfono</h3>
              </div>
              <p className="text-gray-600">
                <a href="tel:+525576801983" className="hover:text-chocolate-600 font-semibold">
                  +52 55 7680 1983
                </a>
              </p>
            </div>

            <div className="card p-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-chocolate-100 rounded-full flex items-center justify-center">
                  <span className="text-2xl">✉️</span>
                </div>
                <h3 className="text-xl font-bold text-chocolate-900">Email</h3>
              </div>
              <p className="text-gray-600">
                <a href="mailto:chocolatemayordomoecat@gmail.com" className="hover:text-chocolate-600 font-semibold">
                  chocolatemayordomoecat@gmail.com
                </a>
              </p>
            </div>

            <div className="card p-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-chocolate-100 rounded-full flex items-center justify-center">
                  <span className="text-2xl">🕐</span>
                </div>
                <h3 className="text-xl font-bold text-chocolate-900">Horario</h3>
              </div>
              <p className="text-gray-600">
                Lunes a Domingo<br />
                <span className="font-semibold">Abierto hasta las 11:00 PM</span>
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="card p-8 lg:p-12">
              <h3 className="text-2xl font-bold mb-8 text-chocolate-900">Envíanos un Mensaje</h3>
              
              {submitted ? (
                <div className="bg-green-100 border-2 border-green-500 text-green-700 px-6 py-4 rounded-lg text-center">
                  <p className="font-semibold">¡Gracias por tu mensaje!</p>
                  <p className="text-sm mt-2">Nos pondremos en contacto pronto.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-chocolate-900 mb-2">
                        Nombre
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-chocolate-600 transition-colors"
                        placeholder="Tu nombre"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-chocolate-900 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-chocolate-600 transition-colors"
                        placeholder="tu@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-chocolate-900 mb-2">
                      Teléfono
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-chocolate-600 transition-colors"
                      placeholder="+52 55 ..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-chocolate-900 mb-2">
                      Mensaje
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-chocolate-600 transition-colors resize-none"
                      placeholder="Tu mensaje..."
                    ></textarea>
                  </div>

                  <button type="submit" className="btn-primary w-full">
                    Enviar Mensaje
                  </button>
                </form>
              )}
            </div>

            {/* Map */}
            <div className="mt-8 rounded-lg overflow-hidden shadow-lg h-96">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3761.3849999999997!2d-99.0427!3d25.3167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1e1e1e1e1e1e1%3A0x1234567890abcdef!2sAv.%20Morelos%20155%2C%20San%20Crist%C3%B3bal%2C%20Ecatepec%2C%20Edomex!5e0!3m2!1ses!2smx!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>

        {/* Additional Services */}
        <div className="mt-20 pt-12 border-t-2 border-chocolate-200">
          <h3 className="text-2xl font-bold text-center mb-12 text-chocolate-900">Servicios Adicionales</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: '🚚',
                title: 'Envío a Domicilio',
                description: 'Realizamos entregas a domicilio en Ecatepec y alrededores',
              },
              {
                icon: '🎁',
                title: 'Pedidos Especiales',
                description: 'Personaliza tu pedido según tus necesidades',
              },
              {
                icon: '👥',
                title: 'Eventos Corporativos',
                description: 'Catering y servicios para eventos especiales',
              },
            ].map((service, index) => (
              <div key={index} className="card p-8 text-center">
                <div className="text-5xl mb-4">{service.icon}</div>
                <h4 className="text-xl font-bold mb-3 text-chocolate-900">{service.title}</h4>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
