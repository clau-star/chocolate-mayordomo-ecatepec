import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-chocolate-900 text-white">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-oaxaca-gold rounded-full flex items-center justify-center">
                <span className="text-chocolate-900 font-bold">CM</span>
              </div>
              <h3 className="text-xl font-bold">Chocolate Mayordomo</h3>
            </div>
            <p className="text-chocolate-200 text-sm">
              El auténtico sabor de Oaxaca en Ecatepec. Chocolate artesanal y productos tradicionales desde 1956.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2 text-chocolate-200 text-sm">
              <li><a href="#" className="hover:text-oaxaca-gold transition-colors">Inicio</a></li>
              <li><a href="#" className="hover:text-oaxaca-gold transition-colors">Galería</a></li>
              <li><a href="#" className="hover:text-oaxaca-gold transition-colors">Productos</a></li>
              <li><a href="#" className="hover:text-oaxaca-gold transition-colors">Contacto</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-4">Contacto</h4>
            <ul className="space-y-2 text-chocolate-200 text-sm">
              <li className="flex items-center gap-2">
                <span>📍</span>
                <span>Av. Morelos #155, Ecatepec</span>
              </li>
              <li className="flex items-center gap-2">
                <span>📞</span>
                <a href="tel:+525576801983" className="hover:text-oaxaca-gold transition-colors">
                  +52 55 7680 1983
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span>✉️</span>
                <a href="mailto:chocolatemayordomoecat@gmail.com" className="hover:text-oaxaca-gold transition-colors">
                  Email
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-lg font-bold mb-4">Síguenos</h4>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/100057587523922"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-oaxaca-gold rounded-full flex items-center justify-center text-chocolate-900 hover:bg-oaxaca-cream transition-colors"
              >
                f
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-oaxaca-gold rounded-full flex items-center justify-center text-chocolate-900 hover:bg-oaxaca-cream transition-colors"
              >
                📷
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-oaxaca-gold rounded-full flex items-center justify-center text-chocolate-900 hover:bg-oaxaca-cream transition-colors"
              >
                🎵
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-chocolate-700 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm text-chocolate-200">
            <div>
              <h5 className="font-bold mb-2">Horario</h5>
              <p>Lunes a Domingo</p>
              <p>Abierto hasta las 11:00 PM</p>
            </div>
            <div className="text-center">
              <p>© {currentYear} Chocolate Mayordomo Ecatepec. Todos los derechos reservados.</p>
            </div>
            <div className="text-right">
              <h5 className="font-bold mb-2">Métodos de Pago</h5>
              <p>Efectivo • Tarjeta • Transferencia</p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-chocolate-700 text-center text-chocolate-300 text-xs">
          <p>Diseñado con ❤️ para Chocolate Mayordomo Ecatepec</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
