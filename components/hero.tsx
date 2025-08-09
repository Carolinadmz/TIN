"use client"

import { useEffect, useState } from "react"

interface HeroProps {
  onParticipate: () => void
}

export default function Hero({ onParticipate }: HeroProps) {
  const [navbarHeight, setNavbarHeight] = useState(0)

  useEffect(() => {
    const navbar = document.querySelector("nav") // Ajusta si tu navbar no es <nav>
    if (navbar) {
      setNavbarHeight(navbar.clientHeight)
    }
  }, [])

  return (
    <section
      id="inicio"
      style={{
        minHeight: `calc(100vh - ${navbarHeight}px)`,
        paddingTop: `${navbarHeight}px`,
      }}
      className="flex items-center relative hero-gradient overflow-hidden"
    >
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-8 items-center">
        {/* Texto */}
        <div className="space-y-8 flex flex-col justify-center lg:pl-20">
          <div className="space-y-6 text-center lg:text-left">
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
              <span className="text-gray-800">Intercambio</span>
              <br />
              <span className="text-purple-600">Generacional</span>
            </h1>
            <p className="text-xl lg:text-2xl text-gray-600 leading-relaxed max-w-lg mx-auto lg:mx-0">
              Donde la sabiduría de los adultos mayores se encuentra con la energía digital de los jóvenes.
              Un espacio de aprendizaje mutuo que construye puentes entre generaciones.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button
              onClick={onParticipate}
              className="btn-primary text-white text-xl font-semibold px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Únete al programa
            </button>
            <button
              onClick={() => {
                const el = document.getElementById("programas")
                if (el) {
                  window.scrollTo({
                    top: el.offsetTop - navbarHeight,
                    behavior: "smooth",
                  })
                }
              }}
              className="border-2 border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white text-xl font-semibold px-8 py-4 rounded-full transition-all duration-300"
            >
              Conoce más
            </button>
          </div>
        </div>

        {/* Imagen */}
        <div className="relative flex justify-center">
          <div className="relative">
            <div className="w-96 h-80 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full shadow-2xl overflow-hidden p-4 flex items-center justify-center">
              <div className="w-full h-full rounded-full overflow-hidden">
                <img
                  src="/images/intercambio-generacional.jpg"
                  alt="Joven enseñando tecnología a adulto mayor"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="absolute -top-4 -right-4 w-full h-full bg-gradient-to-br from-yellow-200 to-green-200 rounded-full opacity-30 -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
