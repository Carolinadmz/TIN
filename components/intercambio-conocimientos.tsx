export default function IntercambioConocimientos() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="absolute top-10 left-10 w-20 h-20 bg-green-100 rounded-full opacity-50"></div>
      <div className="absolute bottom-20 right-20 w-16 h-16 bg-purple-100 rounded-full opacity-60"></div>

      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">¿Cómo funciona nuestro intercambio?</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Creamos conexiones significativas donde cada generación aporta sus fortalezas únicas
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="intercambio-adultos rounded-3xl p-8 text-white shadow-2xl">
              <div className="mb-6">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4">
                  <span className="text-3xl">👨‍🏫</span>
                </div>
                <h3 className="text-3xl font-bold mb-4">Adultos Mayores Enseñan</h3>
                <p className="text-xl mb-6 opacity-90">
                  Comparten décadas de experiencia en oficios tradicionales, cocina, jardinería, carpintería y sabiduría
                  de vida con las nuevas generaciones.
                </p>
              </div>

              <div className="space-y-3 mb-8">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span className="text-lg">Oficios tradicionales</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span className="text-lg">Cocina y recetas familiares</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span className="text-lg">Jardinería y huertos</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span className="text-lg">Experiencias de vida</span>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 -right-4 w-full h-full bg-gradient-to-br from-yellow-200 to-green-200 rounded-3xl opacity-20 -z-10"></div>
          </div>

          <div className="relative">
            <div className="intercambio-jovenes rounded-3xl p-8 text-white shadow-2xl">
              <div className="mb-6">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4">
                  <span className="text-3xl">👩‍💻</span>
                </div>
                <h3 className="text-3xl font-bold mb-4">Jóvenes Enseñan</h3>
                <p className="text-xl mb-6 opacity-90">
                  Comparten sus habilidades digitales y tecnológicas, ayudando a los adultos mayores a conectarse con el
                  mundo digital de manera sencilla y práctica.
                </p>
              </div>

              <div className="space-y-3 mb-8">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span className="text-lg">Uso de smartphones y tablets</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span className="text-lg">Redes sociales y comunicación</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span className="text-lg">Aplicaciones útiles</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span className="text-lg">Seguridad digital</span>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-4 w-full h-full bg-gradient-to-br from-purple-200 to-pink-200 rounded-3xl opacity-20 -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
