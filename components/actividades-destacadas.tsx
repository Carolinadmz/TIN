export default function ActividadesDestacadas() {
  const actividades = [
    {
      titulo: "Talleres de Oficios",
      descripcion: "Aprende y enseña oficios tradicionales. Carpintería, costura, cocina y más. Comparte tu experiencia con las nuevas generaciones.",
      imagen: "/elderly-crafts-teaching.png",
      alt: "Personas mayores aprendiendo oficios tradicionales"
    },
    {
      titulo: "Aprendiendo Tecnología",
      descripcion: "Descubre el mundo digital de forma sencilla. Aprende a usar smartphones, computadoras y redes sociales para conectarte con tu familia.",
      imagen: "/elderly-tech-learning.png",
      alt: "Personas mayores aprendiendo tecnología con instructores jóvenes"
    },
    {
      titulo: "Huertos y Reciclaje",
      descripcion: "Cultiva tu propio huerto y aprende técnicas de reciclaje. Contribuye al cuidado del medio ambiente mientras compartes conocimientos.",
      imagen: "/community-garden-recycling.png",
      alt: "Huerto comunitario con personas mayores enseñando reciclaje y prácticas sostenibles"
    }
  ]

  const scrollToTalleres = () => {
    const element = document.getElementById('talleres')
    if (element) {
      const offsetTop = element.offsetTop - 80
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      })
    }
  }

  return (
    <section className="py-16 bg-amber-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-slate-800 mb-12">
          Nuestras Actividades Destacadas
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {actividades.map((actividad, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <img 
                src={actividad.imagen || "/placeholder.svg"} 
                alt={actividad.alt}
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-semibold text-slate-800 mb-4">
                  {actividad.titulo}
                </h3>
                <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                  {actividad.descripcion}
                </p>
                <button
                  onClick={scrollToTalleres}
                  className="bg-green-200 hover:bg-green-300 text-slate-800 font-semibold px-6 py-3 rounded-lg transition-all duration-300"
                >
                  Ver talleres
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
