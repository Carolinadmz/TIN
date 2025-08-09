"use client"

import { useState } from "react"
import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import IntercambioConocimientos from "@/components/intercambio-conocimientos"
import ProgramasDestacados from "@/components/programas-destacados"
import Mentores from "@/components/mentores"
import Testimonios from "@/components/testimonios"
import Contacto from "@/components/contacto"
import Footer from "@/components/footer"
import WhatsAppFloat from "@/components/whatsapp-float"
import RegistroModal from "@/components/registro-modal"

export default function HomePage() {
  const [showRegistroModal, setShowRegistroModal] = useState(false)

  const handleParticipate = () => {
    setShowRegistroModal(true)
  }

  const handleInscribirse = () => {
    setShowRegistroModal(true)
  }

  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero onParticipate={handleParticipate} />
      <IntercambioConocimientos />
      <ProgramasDestacados onInscribirse={handleInscribirse} />
      <Mentores />
      <Testimonios />
      <Contacto />
      <Footer />
      <WhatsAppFloat />

      <RegistroModal show={showRegistroModal} onClose={() => setShowRegistroModal(false)} />
    </main>
  )
}
