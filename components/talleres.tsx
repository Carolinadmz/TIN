interface TalleresProps {
  onInscribirse: () => void
}

export default function Talleres({ onInscribirse }: TalleresProps) {
  const talleres = [
    {
      titulo: "Cocina Tradicional",
      descripcion: "Comparte y aprende recetas familiares. Cada sábado de 10:00 a 12:00 hrs.",
      fecha: "15 de Enero, 2024",
      imagen: "/elderly-instructor-cooking-class.png",
      alt: "Clase de cocina con instructor mayor enseñando recetas tradicionales"
    },
    {
      titulo: "Tecnología Básica",
      descripcion: "Aprende a usar dispositivos móviles y computadoras. Martes y jueves de 16:00 a 18:00 hrs.",
      fecha: "12 de Enero, 2024",
      imagen: "/elderly-tech-workshop.png",
      alt: "Taller de tecnología con personas mayores aprendiendo a usar tablets y smartphones"
    },
    {
      titulo: "Carpintería Artesanal",
      descripcion: "Aprende técnicas tradicionales de carpintería. Viernes de 14:00 a 17:00 hrs.",
      fecha: "18 de Enero, 2024",
      imagen: "/carpentry-workshop-teaching.png",
      alt: "Taller de carpintería con artesano mayor enseñando a jóvenes"
    },
    {
      titulo: "Huerto Urbano",
      descripcion: "Cultiva tus propios alimentos de forma sostenible. Miércoles de 9:00 a 11:00 hrs.",
      fecha: "10 de Enero, 2024",
      imagen: "/elderly-gardening-workshop.png",
      alt: "Taller de jardinería con personas mayores enseñando agricultura sostenible"
    }
  ]

  return (
    <section id="talleres" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-slate-800 mb-12">
          Nuestros Talleres
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {talleres.map((taller, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <img 
                src={taller.imagen || "/placeholder.svg"} 
                alt={taller.alt}
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-semibold text-slate-800 mb-3">
                  {taller.titulo}
                </h3>
                <p className="text-lg text-slate-600 mb-4 leading-relaxed">
                  {taller.descripcion}
                </p>
                <p className="text-lg font-semibold text-slate-800 mb-6">
                  <strong>Próxima fecha:</strong> {taller.fecha}
                </p>
                <button
                  onClick={onInscribirse}
                  className="bg-green-200 hover:bg-green-300 text-slate-800 font-semibold px-6 py-3 rounded-lg transition-all duration-300 w-full"
                >
                  Inscribirse
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
