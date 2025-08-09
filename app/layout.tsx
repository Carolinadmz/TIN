import type React from "react"
import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Ecos del Saber - Intercambio Generacional",
  description:
    "Conectamos generaciones a través del conocimiento, creando un espacio donde la experiencia se encuentra con la innovación.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className="antialiased">{children}</body>
    </html>
  )
}
