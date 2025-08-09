"use client"

import type React from "react"

import { useState } from "react"

interface RegistroModalProps {
  show: boolean
  onClose: () => void
}

type Step = "tipo-usuario" | "seleccion-programa" | "modalidad" | "registro" | "confirmacion"

export default function RegistroModal({ show, onClose }: RegistroModalProps) {
  const [currentStep, setCurrentStep] = useState<Step>("tipo-usuario")
  const [userType, setUserType] = useState<"adulto" | "joven" | null>(null)
  const [programType, setProgramType] = useState<"ensenar" | "aprender" | null>(null)
  const [modalidad, setModalidad] = useState<"presencial" | "videoconferencia" | "grabado" | null>(null)
  const [formData, setFormData] = useState({
    nombre: "",
    edad: "",
    correo: "",
    telefono: "",
    horario: "",
  })

  const resetModal = () => {
    setCurrentStep("tipo-usuario")
    setUserType(null)
    setProgramType(null)
    setModalidad(null)
    setFormData({ nombre: "", edad: "", correo: "", telefono: "", horario: "" })
  }

  const handleClose = () => {
    resetModal()
    onClose()
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setCurrentStep("confirmacion")
  }

  if (!show) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-500 to-green-500 text-white p-6 rounded-t-3xl">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold">Participa en Ecos del Saber</h2>
              <p className="opacity-90">
                Paso{" "}
                {currentStep === "tipo-usuario"
                  ? "1"
                  : currentStep === "seleccion-programa"
                    ? "2"
                    : currentStep === "modalidad"
                      ? "3"
                      : currentStep === "registro"
                        ? "4"
                        : "5"}{" "}
                de 5
              </p>
            </div>
            <button onClick={handleClose} className="text-white hover:text-gray-200 text-3xl">
              ×
            </button>
          </div>
        </div>

        <div className="p-8">
          {/* Paso 1: Tipo de Usuario */}
          {currentStep === "tipo-usuario" && (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-800 text-center mb-8">¿Quién eres?</h3>
              <div className="grid gap-6">
                <button
                  onClick={() => {
                    setUserType("adulto")
                    setCurrentStep("seleccion-programa")
                  }}
                  className="p-6 border-2 border-green-200 rounded-2xl hover:border-green-400 hover:bg-green-50 transition-all duration-300 text-left"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-2xl">
                      👨‍🏫
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-gray-800">Soy Adulto Mayor</h4>
                      <p className="text-gray-600">Quiero enseñar un oficio o compartir experiencias</p>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => {
                    setUserType("joven")
                    setCurrentStep("seleccion-programa")
                  }}
                  className="p-6 border-2 border-purple-200 rounded-2xl hover:border-purple-400 hover:bg-purple-50 transition-all duration-300 text-left"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center text-2xl">
                      👩‍💻
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-gray-800">Soy Joven</h4>
                      <p className="text-gray-600">Quiero enseñar tecnología o aprender un oficio</p>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* Paso 2: Selección de Programa */}
          {currentStep === "seleccion-programa" && userType && (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-800 text-center mb-8">¿Qué quieres hacer?</h3>
              <div className="grid gap-6">
                <button
                  onClick={() => {
                    setProgramType("ensenar")
                    setCurrentStep("modalidad")
                  }}
                  className={`p-6 border-2 rounded-2xl transition-all duration-300 text-left ${
                    userType === "adulto"
                      ? "border-green-200 hover:border-green-400 hover:bg-green-50"
                      : "border-purple-200 hover:border-purple-400 hover:bg-purple-50"
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div
                      className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl ${
                        userType === "adulto" ? "bg-green-100" : "bg-purple-100"
                      }`}
                    >
                      🎓
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-gray-800">Quiero Enseñar</h4>
                      <p className="text-gray-600">
                        {userType === "adulto"
                          ? "Compartir mis conocimientos y experiencias"
                          : "Enseñar tecnología y habilidades digitales"}
                      </p>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => {
                    setProgramType("aprender")
                    setCurrentStep("modalidad")
                  }}
                  className={`p-6 border-2 rounded-2xl transition-all duration-300 text-left ${
                    userType === "adulto"
                      ? "border-green-200 hover:border-green-400 hover:bg-green-50"
                      : "border-purple-200 hover:border-purple-400 hover:bg-purple-50"
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div
                      className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl ${
                        userType === "adulto" ? "bg-green-100" : "bg-purple-100"
                      }`}
                    >
                      📚
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-gray-800">Quiero Aprender</h4>
                      <p className="text-gray-600">
                        {userType === "adulto"
                          ? "Aprender tecnología y habilidades digitales"
                          : "Aprender oficios tradicionales y experiencias"}
                      </p>
                    </div>
                  </div>
                </button>
              </div>

              <button
                onClick={() => setCurrentStep("tipo-usuario")}
                className="w-full mt-6 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold px-6 py-3 rounded-xl transition-all duration-300"
              >
                Volver
              </button>
            </div>
          )}

          {/* Paso 3: Modalidad */}
          {currentStep === "modalidad" && (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-800 text-center mb-8">Elige la modalidad</h3>
              <div className="space-y-4">
                <button
                  onClick={() => {
                    setModalidad("presencial")
                    setCurrentStep("registro")
                  }}
                  className="w-full p-6 border-2 border-blue-200 rounded-2xl hover:border-blue-400 hover:bg-blue-50 transition-all duration-300 text-left"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-xl">
                      🏢
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-800">Presencial</h4>
                      <p className="text-gray-600">En nuestras instalaciones con fecha y hora específica</p>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => {
                    setModalidad("videoconferencia")
                    setCurrentStep("registro")
                  }}
                  className="w-full p-6 border-2 border-green-200 rounded-2xl hover:border-green-400 hover:bg-green-50 transition-all duration-300 text-left"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-xl">
                      💻
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-800">Videoconferencia en vivo</h4>
                      <p className="text-gray-600">Zoom/Google Meet con link de acceso</p>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => {
                    setModalidad("grabado")
                    setCurrentStep("registro")
                  }}
                  className="w-full p-6 border-2 border-purple-200 rounded-2xl hover:border-purple-400 hover:bg-purple-50 transition-all duration-300 text-left"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-xl">
                      📹
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-800">Material grabado</h4>
                      <p className="text-gray-600">Videos y guías descargables a tu ritmo</p>
                    </div>
                  </div>
                </button>
              </div>

              <button
                onClick={() => setCurrentStep("seleccion-programa")}
                className="w-full mt-6 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold px-6 py-3 rounded-xl transition-all duration-300"
              >
                Volver
              </button>
            </div>
          )}

          {/* Paso 4: Registro */}
          {currentStep === "registro" && (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-800 text-center mb-8">Registro sencillo</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-lg font-medium text-gray-700 mb-2">Nombre completo</label>
                    <input
                      type="text"
                      required
                      value={formData.nombre}
                      onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                      className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:border-purple-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-lg font-medium text-gray-700 mb-2">Edad</label>
                    <input
                      type="number"
                      required
                      value={formData.edad}
                      onChange={(e) => setFormData({ ...formData, edad: e.target.value })}
                      className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:border-purple-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-lg font-medium text-gray-700 mb-2">Correo electrónico</label>
                    <input
                      type="email"
                      value={formData.correo}
                      onChange={(e) => setFormData({ ...formData, correo: e.target.value })}
                      className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:border-purple-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-lg font-medium text-gray-700 mb-2">Teléfono</label>
                    <input
                      type="tel"
                      required
                      value={formData.telefono}
                      onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                      className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:border-purple-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-lg font-medium text-gray-700 mb-2">Preferencia de horario</label>
                  <select
                    required
                    value={formData.horario}
                    onChange={(e) => setFormData({ ...formData, horario: e.target.value })}
                    className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:border-purple-400 focus:outline-none"
                  >
                    <option value="">Selecciona un horario</option>
                    <option value="mañana">Mañana (9:00 - 12:00)</option>
                    <option value="tarde">Tarde (14:00 - 17:00)</option>
                    <option value="noche">Noche (18:00 - 21:00)</option>
                  </select>
                </div>

                {userType === "adulto" && (
                  <div className="bg-green-50 p-4 rounded-xl">
                    <p className="text-green-700 font-medium">
                      💡 ¿Necesitas ayuda con el registro? Puedes llamarnos al +56 9 1234 5678 y un voluntario te
                      ayudará con el proceso.
                    </p>
                  </div>
                )}

                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setCurrentStep("modalidad")}
                    className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold px-6 py-3 rounded-xl transition-all duration-300"
                  >
                    Volver
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-purple-600 to-green-600 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-300"
                  >
                    Completar registro
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Paso 5: Confirmación */}
          {currentStep === "confirmacion" && (
            <div className="space-y-6 text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">✅</span>
              </div>

              <h3 className="text-2xl font-bold text-gray-800">¡Registro completado!</h3>

              <p className="text-lg text-gray-600 mb-8">
                Gracias por unirte a Ecos del Saber. Hemos recibido tu información y te contactaremos pronto.
              </p>

              <div className="bg-gray-50 p-6 rounded-2xl text-left space-y-4">
                <h4 className="text-xl font-bold text-gray-800">Resumen de tu registro:</h4>
                <div className="space-y-2">
                  <p>
                    <strong>Tipo:</strong> {userType === "adulto" ? "Adulto Mayor" : "Joven"}
                  </p>
                  <p>
                    <strong>Programa:</strong> {programType === "ensenar" ? "Enseñar" : "Aprender"}
                  </p>
                  <p>
                    <strong>Modalidad:</strong>{" "}
                    {modalidad === "presencial"
                      ? "Presencial"
                      : modalidad === "videoconferencia"
                        ? "Videoconferencia en vivo"
                        : "Material grabado"}
                  </p>
                  <p>
                    <strong>Horario preferido:</strong> {formData.horario}
                  </p>
                </div>
              </div>

              {modalidad === "presencial" && (
                <div className="bg-blue-50 p-6 rounded-2xl text-left">
                  <h4 className="text-lg font-bold text-blue-800 mb-3">📍 Próximos pasos - Presencial</h4>
                  <ul className="space-y-2 text-blue-700">
                    <li>• Te enviaremos la dirección exacta por WhatsApp</li>
                    <li>• Recibirás la fecha y hora confirmada</li>
                    <li>• Te informaremos qué materiales traer</li>
                    <li>• Incluiremos un mapa para llegar fácilmente</li>
                  </ul>
                </div>
              )}

              {modalidad === "videoconferencia" && (
                <div className="bg-green-50 p-6 rounded-2xl text-left">
                  <h4 className="text-lg font-bold text-green-800 mb-3">💻 Próximos pasos - Videoconferencia</h4>
                  <ul className="space-y-2 text-green-700">
                    <li>• Te enviaremos el link de Zoom/Google Meet</li>
                    <li>• Recibirás el horario confirmado</li>
                    <li>• Te ayudaremos a probar la conexión antes</li>
                    <li>• Incluiremos instrucciones técnicas básicas</li>
                  </ul>
                </div>
              )}

              {modalidad === "grabado" && (
                <div className="bg-purple-50 p-6 rounded-2xl text-left">
                  <h4 className="text-lg font-bold text-purple-800 mb-3">📹 Próximos pasos - Material grabado</h4>
                  <ul className="space-y-2 text-purple-700">
                    <li>• Acceso directo a nuestra biblioteca de videos</li>
                    <li>• Guías descargables en PDF</li>
                    <li>• Aprende a tu propio ritmo</li>
                    <li>• Soporte por WhatsApp cuando lo necesites</li>
                  </ul>
                </div>
              )}

              <button
                onClick={handleClose}
                className="w-full bg-gradient-to-r from-purple-600 to-green-600 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 text-lg"
              >
                ¡Perfecto, estoy listo!
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
