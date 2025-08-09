export default function Testimonios() {
  const testimonios = [
    {
      nombre: "Elena Vásquez",
      edad: "68 años",
      testimonio:
        "Aprender a usar WhatsApp me cambió la vida. Ahora puedo hablar con mis nietos todos los días y ellos aprenden mis recetas de empanadas.",
      tipo: "Adulto Mayor",
      imagen: "/elderly-hispanic-woman-smiling.png",
    },
    {
      nombre: "Mateo Silva",
      edad: "22 años",
      testimonio:
        "Don Carlos me enseñó carpintería tradicional que no se aprende en YouTube. Es increíble la paciencia y sabiduría que tiene.",
      tipo: "Joven",
      imagen: "/hombre.jpg",
    },
    {
      nombre: "Roberto Mendoza",
      edad: "72 años",
      testimonio:
        "Los jóvenes me ayudaron a crear mi cuenta de banco digital. Ahora puedo hacer transferencias sin salir de casa.",
      tipo: "Adulto Mayor",
      imagen: "/señor.jpeg",
    },
  ]

  return (
    <section id="testimonios" className="py-20 testimonios-gradient relative overflow-hidden">
      <div className="absolute top-20 left-10 w-28 h-28 bg-yellow-200 rounded-full opacity-30 animate-pulse-custom"></div>
      <div className="absolute bottom-10 right-20 w-20 h-20 bg-green-200 rounded-full opacity-40 animate-bounce-custom"></div>

      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">Historias que Inspiran</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Descubre cómo nuestro programa ha transformado vidas y creado conexiones especiales
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {testimonios.map((testimonio, index) => (
            <div key={index} className="group relative">
              <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 h-full flex flex-col">
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-center mb-6">
                    <img
                      src={testimonio.imagen || "/placeholder.svg"}
                      alt={testimonio.nombre}
                      className="w-16 h-16 rounded-full object-cover mr-4 shadow-lg"
                    />
                    <div>
                      <h4 className="text-xl font-bold text-gray-800">{testimonio.nombre}</h4>
                      <p className="text-gray-600">{testimonio.edad}</p>
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                          testimonio.tipo === "Adulto Mayor"
                            ? "bg-green-100 text-green-600"
                            : "bg-purple-100 text-purple-600"
                        }`}
                      >
                        {testimonio.tipo}
                      </span>
                    </div>
                  </div>

                  <div className="flex-grow flex flex-col justify-center">
                    <div className="text-4xl text-purple-300 mb-2">"</div>
                    <p className="text-lg text-gray-700 leading-relaxed italic">{testimonio.testimonio}</p>
                    <div className="text-4xl text-purple-300 text-right">"</div>
                  </div>
                </div>
              </div>

              <div
                className={`absolute -top-4 -right-4 w-20 h-20 rounded-full opacity-20 -z-10 ${
                  index % 3 === 0 ? "bg-purple-300" : index % 3 === 1 ? "bg-green-300" : "bg-yellow-300"
                }`}
              ></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
