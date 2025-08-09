'use client'

import { useState } from 'react'

interface MentoriaModalProps {
  show: boolean
  onClose: () => void
  mentorInfo: {type: 'adulto' | 'joven', index: number} | null
}

export default function MentoriaModal({ show, onClose, mentorInfo }: MentoriaModalProps) {
  const [formData, setFormData] = useState({
    nombre: '',
    edad: '',
    correo: '',
    telefono: '',
    experiencia: '',
    objetivos: '',
    modalidad: '',
    horario: ''
  })

  const mentoresAdultos = [
    { nombre: "María González", especialidad: "Cocina tradicional" },
    { nombre: "Carlos Ruiz", especialidad: "Carpintería artesanal" }
  ]

  const mentoresJovenes = [
    { nombre: "Sofía Morales", especialidad: "Tecnología para adultos mayores" },
    { nombre: "Diego Herrera", especialidad: "Diseño digital accesible" }
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('¡Solicitud de mentoría enviada! Te contactaremos pronto para coordinar tu primera sesión.')
    setFormData({
      nombre: '', edad: '', correo: '', telefono: '', 
      experiencia: '', objetivos: '', modalidad: '', horario: ''
    })
    onClose()
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  if (!show || !mentorInfo) return null

  const mentor = mentorInfo.type === 'adulto' 
    ? mentoresAdultos[mentorInfo.index] 
    : mentoresJovenes[mentorInfo.index]
  const isAdulto = mentorInfo.type === 'adulto'

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className={`p-6 rounded-t-3xl text-white ${isAdulto ? 'bg-gradient-to-r from-green-500 to-green-600' : 'bg-gradient-to-r from-purple-500 to-purple-600'}`}>
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold">Solicitar Mentoría</h2>
              <p className="opacity-90">con {mentor.nombre} - {mentor.especialidad}</p>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 text-3xl"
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
                <label htmlFor="correo" className="block text-lg font-medium text-gray-700 mb-2">
                  Correo electrónico
                </label>
                <input
                  type="email"
                  id="correo"
                  name="correo"
                  value={formData.correo}
                  onChange={handleChange}
                  className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:border-purple-400 focus:outline-none"
                />
              </div>
              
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
            </div>
            
            <div>
              <label htmlFor="experiencia" className="block text-lg font-medium text-gray-700 mb-2">
                ¿Cuál es tu nivel de experiencia en {mentor.especialidad.toLowerCase()}?
              </label>
              <textarea
                id="experiencia"
                name="experiencia"
                value={formData.experiencia}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:border-purple-400 focus:outline-none resize-none"
                placeholder="Ej: Principiante, intermedio, o describe tu experiencia previa..."
              />
            </div>
            
            <div>
              <label htmlFor="objetivos" className="block text-lg font-medium text-gray-700 mb-2">
                ¿Qué objetivos tienes para esta mentoría?
              </label>
              <textarea
                id="objetivos"
                name="objetivos"
                value={formData.objetivos}
                onChange={handleChange}
                rows={3}
                required
                className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:border-purple-400 focus:outline-none resize-none"
                placeholder="Describe qué te gustaría aprender o lograr..."
              />
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="modalidad" className="block text-lg font-medium text-gray-700 mb-2">
                  Modalidad preferida
                </label>
                <select
                  id="modalidad"
                  name="modalidad"
                  value={formData.modalidad}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:border-purple-400 focus:outline-none"
                >
                  <option value="">Selecciona modalidad</option>
                  <option value="presencial">Presencial</option>
                  <option value="videoconferencia">Videoconferencia</option>
                  <option value="mixta">Mixta (presencial + virtual)</option>
                </select>
              </div>
              
              <div>
                <label htmlFor="horario" className="block text-lg font-medium text-gray-700 mb-2">
                  Horario preferido
                </label>
                <select
                  id="horario"
                  name="horario"
                  value={formData.horario}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:border-purple-400 focus:outline-none"
                >
                  <option value="">Selecciona horario</option>
                  <option value="mañana">Mañana (9:00 - 12:00)</option>
                  <option value="tarde">Tarde (14:00 - 17:00)</option>
                  <option value="noche">Noche (18:00 - 21:00)</option>
                  <option value="flexible">Horario flexible</option>
                </select>
              </div>
            </div>
            
            <div className={`p-4 rounded-xl ${isAdulto ? 'bg-green-50' : 'bg-purple-50'}`}>
              <p className={`font-medium ${isAdulto ? 'text-green-700' : 'text-purple-700'}`}>
                💡 Las mentorías incluyen:
              </p>
              <ul className={`mt-2 space-y-1 ${isAdulto ? 'text-green-600' : 'text-purple-600'}`}>
                <li>• Sesiones personalizadas de 1-2 horas</li>
                <li>• Material de apoyo personalizado</li>
                <li>• Seguimiento de tu progreso</li>
                <li>• Acceso a recursos adicionales</li>
              </ul>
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
                  isAdulto 
                    ? 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700' 
                    : 'bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700'
                }`}
              >
                Solicitar mentoría
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
