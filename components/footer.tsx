export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-4 gap-8 mb-8">
          <div className="lg:col-span-2">
            <div className="h-16 w-40 bg-white rounded-lg flex items-center justify-center mb-4">
              <span className="text-gray-900 font-bold">Ecos del Saber</span>
            </div>
            <p className="text-lg leading-relaxed text-gray-300 max-w-md">
              Conectando generaciones a través del conocimiento. Creamos puentes entre la sabiduría tradicional y la
              innovación digital.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-4">Programas</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Intercambio Culinario
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Oficios + Tecnología
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Agricultura Digital
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Mentorías
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-4">Contacto</h4>
            <ul className="space-y-2 text-gray-300">
              <li>+52 55 1234 5678</li>
              <li>ecosdelsaber@org.com</li>
              <li>CDMX, México</li>
            </ul>

            <div className="flex space-x-4 mt-6">
              <a href="#" className="text-2xl hover:text-purple-400 transition-colors" aria-label="Facebook">
                📘
              </a>
              <a href="#" className="text-2xl hover:text-purple-400 transition-colors" aria-label="Instagram">
                📷
              </a>
              <a href="#" className="text-2xl hover:text-purple-400 transition-colors" aria-label="WhatsApp">
                💬
              </a>
            </div>
          </div>
        </div>

        <hr className="border-gray-700 mb-6" />
        <div className="text-center text-gray-400">
          <p>&copy; 2024 Ecos del Saber. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
