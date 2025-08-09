"use client"

import { useState } from "react"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      const offsetTop = element.offsetTop - 80
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      })
    }
    setIsOpen(false)
  }

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center py-3">
          {/* Logo más grande y menos espacio */}
          <div className="flex items-center">
            <div className="w-30 h-30 rounded-lg flex items-center justify-center">
              <img src="/logo.png" alt="Logo Ecos del Saber" className="w-24 h-24 object-contain" />
            </div>
          </div>

          {/* Desktop Menu - más cerca del logo */}
          <div className="hidden lg:flex space-x-8 ml-18">
            {[
              { name: "Inicio", id: "inicio" },
              { name: "Programas", id: "programas" },
              { name: "Mentores", id: "mentores" },
              { name: "Testimonios", id: "testimonios" },
              { name: "Contacto", id: "contacto" },
            ].map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.id)}
                className="text-lg font-medium text-gray-700 hover:text-purple-600 transition-colors duration-300"
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden text-gray-700 text-2xl">
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden pb-4 bg-white rounded-lg shadow-lg mt-2">
            {[
              { name: "Inicio", id: "inicio" },
              { name: "Programas", id: "programas" },
              { name: "Mentores", id: "mentores" },
              { name: "Testimonios", id: "testimonios" },
              { name: "Contacto", id: "contacto" },
            ].map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-left text-lg font-medium text-gray-700 hover:text-purple-600 hover:bg-gray-50 px-4 py-3 transition-all duration-300"
              >
                {item.name}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  )
}
