export default function Mentorias() {
  const mentores = [
    {
      nombre: "María González",
      especialidad: "Especialista en cocina tradicional con 40 años de experiencia. Le encanta compartir recetas familiares y técnicas culinarias.",
      imagen: "/elderly-woman-chef-smiling.png",
      alt: "María González, mentora especialista en cocina tradicional"
    },
    {
      nombre: "Carlos Ruiz",
      especialidad: "Maestro carpintero jubilado con más de 35 años creando muebles artesanales. Experto en técnicas tradicionales de carpintería.",
      imagen: "/elderly-carpenter.png",
      alt: "Carlos Ruiz, mentor especialista en carpintería"
    },
    {
      nombre: "Ana Martínez",
      especialidad: "Ingeniera agrónoma jubilada, especialista en huertos urbanos y agricultura sostenible. Promotora del cuidado ambiental.",
      imagen: "/placeholder.svg?height=150&width=150",
      alt: "Ana Martínez, mentora especialista en jardinería"
    }
  ]

  return (
    <section id="mentorias" className="py-16 bg-amber-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-slate-800 mb-12">
          Nuestros Mentores
        </h2>
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {mentores.map((mentor, index) => (
            <div key={index} className="text-center">
              <img 
                src={mentor.imagen || "/placeholder.svg"} 
                alt={mentor.alt}
                className="w-40 h-40 rounded-full object-cover mx-auto mb-6 shadow-lg"
              />
              <h3 className="text-2xl font-semibold text-slate-800 mb-4">
                {mentor.nombre}
              </h3>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                {mentor.especialidad}
              </p>
              <button className="bg-white border-2 border-green-200 hover:bg-green-200 text-slate-800 font-semibold px-6 py-3 rounded-lg transition-all duration-300">
                Conóceme
              </button>
            </div>
          ))}
        </div>
        <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          <div className="text-center">
            <button className="bg-green-200 hover:bg-green-300 text-slate-800 font-semibold px-8 py-4 rounded-xl transition-all duration-300 text-xl w-full">
              Quiero ser mentor
            </button>
          </div>
          <div className="text-center">
            <button className="bg-green-200 hover:bg-green-300 text-slate-800 font-semibold px-8 py-4 rounded-xl transition-all duration-300 text-xl w-full">
              Quiero aprender
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
