"use client"

import { useState } from "react"

export default function Mentores() {
  const [selectedMentor, setSelectedMentor] = useState<{ type: "adulto" | "joven"; index: number } | null>(null)

  const mentoresAdultos = [
    {
      nombre: "María González",
      especialidad: "Maestra de cocina tradicional",
      experiencia: "40 años de experiencia culinaria",
      imagen: "/images/mentores/maria-gonzalez.jpg",
      biografia:
        "María comenzó a cocinar a los 12 años junto a su abuela en el campo. Durante 40 años perfeccionó recetas familiares que han pasado de generación en generación. Especialista en cocina chilena tradicional, empanadas, sopaipillas y conservas caseras.",
      logros: [
        "Ganadora del concurso de empanadas tradicionales 2019",
        "Autora del libro 'Sabores de la Abuela'",
        "Fundadora del grupo 'Cocineras Tradicionales de Santiago'",
        "Mentora de 50+ jóvenes en técnicas culinarias",
      ],
      especialidades: [
        "Empanadas y masas tradicionales",
        "Conservas y mermeladas caseras",
        "Cocina chilena regional",
        "Técnicas de fermentación tradicional",
      ],
    },
    {
      nombre: "Carlos Ruiz",
      especialidad: "Maestro carpintero",
      experiencia: "35 años creando muebles artesanales",
      imagen: "/images/mentores/carlos-ruiz.jpg",
      biografia:
        "Carlos aprendió carpintería de su padre a los 16 años. Durante 35 años ha creado muebles únicos usando técnicas tradicionales. Especialista en restauración de muebles antiguos y creación de piezas artesanales.",
      logros: [
        "Restaurador oficial de muebles patrimoniales",
        "Creador de más de 500 muebles artesanales",
        "Profesor en escuela técnica por 15 años",
        "Mentor de 80+ jóvenes en carpintería",
      ],
      especialidades: [
        "Restauración de muebles antiguos",
        "Tallado en madera tradicional",
        "Técnicas de ensamble sin clavos",
        "Acabados naturales y barnices",
      ],
    },
  ]

  const mentoresJovenes = [
    {
      nombre: "Sofía Morales",
      especialidad: "Desarrolladora de apps",
      experiencia: "Especialista en tecnología para adultos mayores",
      imagen: "/images/mentores/sofia-morales.jpg",
      biografia:
        "Sofía es ingeniera en informática con 8 años de experiencia en desarrollo de aplicaciones. Se especializa en crear interfaces amigables para adultos mayores. Ha desarrollado 3 apps específicamente diseñadas para facilitar el uso de tecnología en la tercera edad.",
      logros: [
        "Desarrolladora de la app 'Fácil Conectar' para adultos mayores",
        "Ganadora del premio 'Innovación Social 2023'",
        "Instructora certificada en alfabetización digital",
        "Mentora de 100+ adultos mayores en tecnología",
      ],
      especialidades: [
        "Desarrollo de interfaces accesibles",
        "Enseñanza de uso de smartphones",
        "Aplicaciones de comunicación familiar",
        "Seguridad digital para adultos mayores",
      ],
    },
    {
      nombre: "Diego Herrera",
      especialidad: "Diseñador UX/UI",
      experiencia: "Experto en interfaces accesibles",
      imagen: "/images/mentores/diego-herrera.jpg",
      biografia:
        "Diego es diseñador UX/UI con 6 años de experiencia en crear experiencias digitales accesibles. Se especializa en diseño inclusivo y ha trabajado en proyectos gubernamentales para mejorar la accesibilidad digital.",
      logros: [
        "Diseñador principal del portal 'Chile Atiende Digital'",
        "Certificado en diseño accesible internacional",
        "Consultor en accesibilidad digital gubernamental",
        "Mentor de 75+ adultos mayores en uso de tecnología",
      ],
      especialidades: [
        "Diseño de interfaces accesibles",
        "Enseñanza de navegación web",
        "Aplicaciones bancarias y gubernamentales",
        "Herramientas de comunicación digital",
      ],
    },
  ]

  return (
    <section id="mentores" className="py-20 bg-white relative overflow-hidden">
      <div className="absolute top-10 right-20 w-32 h-32 bg-gradient-to-br from-purple-100 to-green-100 rounded-full opacity-50"></div>
      <div className="absolute bottom-20 left-10 w-20 h-20 bg-yellow-100 rounded-full opacity-60"></div>

      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">Conoce a nuestros Mentores</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Personas extraordinarias que comparten sus conocimientos y pasión por enseñar
          </p>
        </div>

        {/* Mentores Adultos Mayores */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center text-green-600 mb-8">Mentores de Experiencia</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {mentoresAdultos.map((mentor, index) => (
              <div key={index} className="group relative">
                <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 h-full flex flex-col">
                  <div className="p-8 text-center flex flex-col flex-grow">
                    <div className="flex-grow">
                      <div className="mb-6">
                        <img
                          src={mentor.imagen || "/placeholder.svg"}
                          alt={mentor.nombre}
                          className="w-32 h-32 rounded-full object-cover mx-auto shadow-lg"
                        />
                      </div>
                      <h4 className="text-2xl font-bold text-gray-800 mb-2">{mentor.nombre}</h4>
                      <p className="text-lg font-semibold text-green-600 mb-2">{mentor.especialidad}</p>
                      <p className="text-gray-600 mb-6">{mentor.experiencia}</p>
                    </div>
                    <button
                      onClick={() => setSelectedMentor({ type: "adulto", index })}
                      className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white font-semibold px-6 py-3 rounded-full hover:shadow-lg transition-all duration-300 mt-auto"
                    >
                      Conocer más
                    </button>
                  </div>
                </div>

                <div className="absolute -top-4 -right-4 w-20 h-20 bg-green-300 rounded-full opacity-20 -z-10"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Mentores Jóvenes */}
        <div>
          <h3 className="text-3xl font-bold text-center text-purple-600 mb-8">Mentores Digitales</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {mentoresJovenes.map((mentor, index) => (
              <div key={index} className="group relative">
                <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 h-full flex flex-col">
                  <div className="p-8 text-center flex flex-col flex-grow">
                    <div className="flex-grow">
                      <div className="mb-6">
                        <img
                          src={mentor.imagen || "/placeholder.svg"}
                          alt={mentor.nombre}
                          className="w-32 h-32 rounded-full object-cover mx-auto shadow-lg"
                        />
                      </div>
                      <h4 className="text-2xl font-bold text-gray-800 mb-2">{mentor.nombre}</h4>
                      <p className="text-lg font-semibold text-purple-600 mb-2">{mentor.especialidad}</p>
                      <p className="text-gray-600 mb-6">{mentor.experiencia}</p>
                    </div>
                    <button
                      onClick={() => setSelectedMentor({ type: "joven", index })}
                      className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white font-semibold px-6 py-3 rounded-full hover:shadow-lg transition-all duration-300 mt-auto"
                    >
                      Conocer más
                    </button>
                  </div>
                </div>

                <div className="absolute -top-4 -right-4 w-20 h-20 bg-purple-300 rounded-full opacity-20 -z-10"></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedMentor && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            {(() => {
              const mentor =
                selectedMentor.type === "adulto"
                  ? mentoresAdultos[selectedMentor.index]
                  : mentoresJovenes[selectedMentor.index]
              const isAdulto = selectedMentor.type === "adulto"

              return (
                <>
                  <div
                    className={`p-6 rounded-t-3xl text-white ${isAdulto ? "bg-gradient-to-r from-green-500 to-green-600" : "bg-gradient-to-r from-purple-500 to-purple-600"}`}
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-4">
                        <img
                          src={mentor.imagen || "/placeholder.svg"}
                          alt={mentor.nombre}
                          className="w-20 h-20 rounded-full object-cover border-4 border-white/30"
                        />
                        <div>
                          <h3 className="text-2xl font-bold">{mentor.nombre}</h3>
                          <p className="opacity-90">{mentor.especialidad}</p>
                          <p className="opacity-80">{mentor.experiencia}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => setSelectedMentor(null)}
                        className="text-white hover:text-gray-200 text-3xl"
                      >
                        ×
                      </button>
                    </div>
                  </div>

                  <div className="p-8">
                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <h4 className="text-2xl font-bold text-gray-800 mb-4">Biografía</h4>
                        <p className="text-lg text-gray-700 leading-relaxed mb-6">{mentor.biografia}</p>

                        <h4 className="text-2xl font-bold text-gray-800 mb-4">Especialidades</h4>
                        <ul className="space-y-2">
                          {mentor.especialidades.map((especialidad, idx) => (
                            <li key={idx} className="flex items-start space-x-3">
                              <div
                                className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${isAdulto ? "bg-green-500" : "bg-purple-500"}`}
                              ></div>
                              <span className="text-gray-700">{especialidad}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-2xl font-bold text-gray-800 mb-4">Logros Destacados</h4>
                        <ul className="space-y-3">
                          {mentor.logros.map((logro, idx) => (
                            <li key={idx} className={`p-4 rounded-xl ${isAdulto ? "bg-green-50" : "bg-purple-50"}`}>
                              <div className="flex items-start space-x-3">
                                <div
                                  className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${isAdulto ? "bg-green-500" : "bg-purple-500"}`}
                                >
                                  <span className="text-white text-sm">✓</span>
                                </div>
                                <span className="text-gray-700 font-medium">{logro}</span>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </>
              )
            })()}
          </div>
        </div>
      )}
    </section>
  )
}
