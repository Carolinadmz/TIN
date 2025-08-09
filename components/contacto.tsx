"use client"

import type React from "react"

import { useState } from "react"

export default function Contacto() {
  const [email, setEmail] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Email suscrito:", email)
    alert("¡Gracias por tu interés! Te contactaremos pronto.")
    setEmail("")
  }

  return (
    <section id="contacto" className="py-20 contacto-gradient text-white relative overflow-hidden">
      <div className="absolute top-10 right-10 w-32 h-32 bg-white/10 rounded-full"></div>
      <div className="absolute bottom-20 left-20 w-20 h-20 bg-white/10 rounded-full"></div>

      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">¿Listo para comenzar?</h2>
            <p className="text-xl mb-8 opacity-90">
              Únete a nuestra comunidad de aprendizaje intergeneracional y descubre todo lo que puedes enseñar y
              aprender.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <span className="text-2xl">📞</span>
                </div>
                <div>
                  <p className="font-semibold">Teléfono</p>
                  <p className="opacity-90">+52 55 1234 5678</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <span className="text-2xl">✉️</span>
                </div>
                <div>
                  <p className="font-semibold">Email</p>
                  <p className="opacity-90">ecosdelsaber@org.com</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <span className="text-2xl">📍</span>
                </div>
                <div>
                  <p className="font-semibold">Ubicación</p>
                  <p className="opacity-90">CDMX, México</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8">
            <h3 className="text-2xl font-bold mb-6">Mantente informado</h3>
            <p className="text-lg mb-6 opacity-90">
              Recibe noticias sobre nuevos programas y eventos de intercambio generacional.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Tu correo electrónico"
                  required
                  className="w-full px-6 py-4 text-lg bg-white/20 border border-white/30 rounded-full placeholder-white/70 text-white focus:outline-none focus:ring-2 focus:ring-white/50"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-white text-purple-600 font-semibold px-6 py-4 rounded-full hover:bg-gray-100 transition-all duration-300 text-lg"
              >
                Comenzar ahora
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
