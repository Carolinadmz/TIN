"use client"

import { useState } from "react"

interface ProgramasDestacadosProps {
  onInscribirse: () => void
}

export default function ProgramasDestacados({ onInscribirse }: ProgramasDestacadosProps) {
  const [selectedProgram, setSelectedProgram] = useState<number | null>(null)

  const programas = [
    {
      titulo: "Cocina Tradicional + Apps de Recetas",
      descripcion:
        "Los adultos enseñan recetas familiares mientras los jóvenes muestran apps de cocina y conversión de medidas.",
      categoria: "Intercambio Culinario",
      imagen: "/images/programas/cocina-programa.jpg",
      detalles: {
        duracion: "2 horas por sesión, 1 vez por semana",
        participantes: "4-6 personas por grupo (2-3 adultos mayores, 2-3 jóvenes)",
        contenido: [
          "Preparación de recetas tradicionales familiares",
          "Uso de aplicaciones de cocina y conversión de medidas",
          "Técnicas de conservación de alimentos",
          "Fotografía de platos para redes sociales",
          "Creación de recetarios digitales compartidos",
        ],
        beneficios: [
          "Preservación de tradiciones culinarias",
          "Digitalización de recetas familiares",
          "Intercambio cultural gastronómico",
          "Desarrollo de habilidades tecnológicas básicas",
        ],
      },
    },
    {
      titulo: "Carpintería + Diseño Digital",
      descripcion: "Técnicas tradicionales de carpintería combinadas con herramientas de diseño digital y medición.",
      categoria: "Oficios + Tecnología",
      imagen: "/images/programas/carpinteria-programa.jpg",
      detalles: {
        duracion: "3 horas por sesión, 1 vez por semana",
        participantes: "6-8 personas por grupo (3-4 adultos mayores, 3-4 jóvenes)",
        contenido: [
          "Técnicas tradicionales de carpintería y ebanistería",
          "Uso de aplicaciones de diseño 3D básico",
          "Herramientas digitales de medición y cálculo",
          "Documentación fotográfica del proceso",
          "Creación de planos digitales simples",
        ],
        beneficios: [
          "Preservación de oficios tradicionales",
          "Modernización de técnicas artesanales",
          "Desarrollo de proyectos colaborativos",
          "Integración de herramientas digitales en oficios",
        ],
      },
    },
    {
      titulo: "Jardinería + Apps Agrícolas",
      descripcion: "Sabiduría en cultivos tradicionales junto con aplicaciones para identificar plantas y clima.",
      categoria: "Agricultura Digital",
      imagen: "/images/programas/jardineria-programa.jpg",
      detalles: {
        duracion: "2.5 horas por sesión, 1 vez por semana",
        participantes: "6-10 personas por grupo (3-5 adultos mayores, 3-5 jóvenes)",
        contenido: [
          "Técnicas tradicionales de cultivo y cuidado de plantas",
          "Uso de apps para identificación de plantas y plagas",
          "Aplicaciones de pronóstico del tiempo y riego",
          "Documentación digital del crecimiento de plantas",
          "Creación de calendarios de siembra digitales",
        ],
        beneficios: [
          "Conocimiento tradicional de agricultura",
          "Optimización con tecnología moderna",
          "Monitoreo digital de cultivos",
          "Comunidad de jardineros intergeneracional",
        ],
      },
    },
  ]

  return (
    <section id="programas" className="py-20 programas-gradient relative overflow-hidden">
      <div className="absolute top-20 right-10 w-24 h-24 bg-yellow-200 rounded-full opacity-30 animate-pulse-custom"></div>
      <div className="absolute bottom-40 left-20 w-16 h-16 bg-green-200 rounded-full opacity-40 animate-bounce-custom"></div>

      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">Nuestros Programas</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experiencias de aprendizaje únicas donde cada generación aporta y recibe conocimientos valiosos
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {programas.map((programa, index) => (
            <div key={index} className="group relative">
              <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 h-full flex flex-col">
                <div className="relative overflow-hidden">
                  <img
                    src={programa.imagen || "/placeholder.svg"}
                    alt={programa.titulo}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                      {programa.categoria}
                    </span>
                  </div>
                </div>

                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex-grow">
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">{programa.titulo}</h3>
                    <p className="text-lg text-gray-600 leading-relaxed mb-6">{programa.descripcion}</p>
                  </div>
                  <button
                    onClick={() => setSelectedProgram(index)}
                    className="programa-btn text-white font-semibold px-6 py-3 rounded-full hover:shadow-lg transition-all duration-300 w-full mt-auto"
                  >
                    Conoce más
                  </button>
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

      {selectedProgram !== null && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="bg-gradient-to-r from-purple-500 to-green-500 text-white p-6 rounded-t-3xl">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-2xl font-bold">{programas[selectedProgram].titulo}</h3>
                  <p className="opacity-90">{programas[selectedProgram].categoria}</p>
                </div>
                <button onClick={() => setSelectedProgram(null)} className="text-white hover:text-gray-200 text-3xl">
                  ×
                </button>
              </div>
            </div>

            <div className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <img
                    src={programas[selectedProgram].imagen || "/placeholder.svg"}
                    alt={programas[selectedProgram].titulo}
                    className="w-full h-64 object-cover rounded-2xl mb-6"
                  />
                  <div className="bg-gray-50 p-6 rounded-2xl">
                    <h4 className="text-xl font-bold text-gray-800 mb-4">Detalles del Programa</h4>
                    <div className="space-y-3">
                      <div>
                        <span className="font-semibold text-gray-700">Duración:</span>
                        <p className="text-gray-600">{programas[selectedProgram].detalles.duracion}</p>
                      </div>
                      <div>
                        <span className="font-semibold text-gray-700">Participantes:</span>
                        <p className="text-gray-600">{programas[selectedProgram].detalles.participantes}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-xl font-bold text-gray-800 mb-4">¿Qué aprenderás?</h4>
                    <ul className="space-y-2">
                      {programas[selectedProgram].detalles.contenido.map((item, idx) => (
                        <li key={idx} className="flex items-start space-x-3">
                          <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xl font-bold text-gray-800 mb-4">Beneficios</h4>
                    <ul className="space-y-2">
                      {programas[selectedProgram].detalles.beneficios.map((item, idx) => (
                        <li key={idx} className="flex items-start space-x-3">
                          <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedProgram(null)
                      onInscribirse()
                    }}
                    className="w-full programa-btn text-white font-semibold px-6 py-3 rounded-full hover:shadow-lg transition-all duration-300"
                  >
                    Inscribirse al programa
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
