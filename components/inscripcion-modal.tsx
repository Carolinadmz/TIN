'use client'

import { useState } from 'react'

interface InscripcionModalProps {
  show: boolean
  onClose: () => void
  type: 'ensenar' | 'aprender'
}

export default function InscripcionModal({ show, onClose, type }: InscripcionModalProps) {
  const [formData, setFormData] = useState({
    nombre: '',
    edad: '',
    telefono: '',
    email: '',
    experiencia: '',
    interes: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Inscripción enviada:', { ...formData, type })
    alert('¡Inscripción enviada correctamente! Te contactaremos pronto.')
    setFormData({ nombre: '', edad: '', telefono: '', email: '', experiencia: '', interes: '' })
    onClose()
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  if (!show) return null

  const isEnsenar = type === 'ensenar'

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className={`p-6 rounded-t-3xl ${isEnsenar ? 'bg-gradient-to-r from-green-500 to-purple-500' : 'bg-gradient-to-r from-purple-500 to-green-500'} text-white`}>
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold">
                {isEnsenar ? 'Quiero Enseñar' : 'Quiero Aprender'}
              </h2>
              <p className="opacity-90">
                {isEnsenar 
                  ? 'Comparte tus conocimientos con las nuevas generaciones' 
                  : 'Aprende nuevas habilidades de nuestros mentores'
                }
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 text-3xl"
              aria-label="Cerrar modal"
            >
              ×
            </button>
          </div>
        </div>
        
        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="nombre" className="block text-lg font-medium text-gray-700 mb-2">
                  Nombre completo
                </label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:border-purple-400 focus:outline-none"
                />
              </div>
              
              <div>
                <label htmlFor="edad" className="block text-lg font-medium text-gray-700 mb-2">
                  Edad
                </label>
                <input
                  type="number"
                  id="edad"
                  name="edad"
                  value={formData.edad}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:border-purple-400 focus:outline-none"
                />
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="telefono" className="block text-lg font-medium text-gray-700 mb-2">
                  Teléfono
                </label>
                <input
                  type="tel"
                  id="telefono"
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:border-purple-400 focus:outline-none"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-lg font-medium text-gray-700 mb-2">
                  Correo electrónico
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:border-purple-400 focus:outline-none"
                />
              </div>
            </div>
            
            <div>
              <label htmlFor="experiencia" className="block text-lg font-medium text-gray-700 mb-2">
                {isEnsenar ? '¿Qué conocimientos te gustaría compartir?' : '¿Qué te gustaría aprender?'}
              </label>
              <textarea
                id="experiencia"
                name="experiencia"
                value={formData.experiencia}
                onChange={handleChange}
                rows={3}
                placeholder={isEnsenar 
                  ? 'Ej: Cocina tradicional, carpintería, jardinería, costura...' 
                  : 'Ej: Uso de smartphone, redes sociales, aplicaciones útiles...'
                }
                className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:border-purple-400 focus:outline-none resize-none"
              />
            </div>
            
            <div>
              <label htmlFor="interes" className="block text-lg font-medium text-gray-700 mb-2">
                ¿Por qué te interesa este programa?
              </label>
              <textarea
                id="interes"
                name="interes"
                value={formData.interes}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:border-purple-400 focus:outline-none resize-none"
              />
            </div>
            
            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold px-6 py-4 rounded-xl transition-all duration-300 text-lg"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className={`flex-1 font-semibold px-6 py-4 rounded-xl transition-all duration-300 text-lg text-white ${
                  isEnsenar 
                    ? 'bg-gradient-to-r from-green-500 to-purple-500 hover:from-green-600 hover:to-purple-600' 
                    : 'bg-gradient-to-r from-purple-500 to-green-500 hover:from-purple-600 hover:to-green-600'
                }`}
              >
                {isEnsenar ? 'Quiero enseñar' : 'Quiero aprender'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
