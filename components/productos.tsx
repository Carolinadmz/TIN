export default function Productos() {
  const productos = [
    {
      titulo: "Kit de Huerto Urbano",
      descripcion: "Todo lo necesario para comenzar tu huerto en casa. Incluye semillas, macetas biodegradables y manual de cultivo.",
      precio: "$25.000",
      imagen: "/placeholder.svg?height=300&width=400",
      alt: "Kit ecológico de jardinería con semillas y herramientas"
    },
    {
      titulo: "Libro de Recetas Tradicionales",
      descripcion: "Recopilación de recetas familiares de nuestros mentores. Más de 100 recetas con historia y tradición.",
      precio: "$15.000",
      imagen: "/placeholder.svg?height=300&width=400",
      alt: "Libro de cocina educativo con recetas tradicionales"
    },
    {
      titulo: "Kit Básico de Carpintería",
      descripcion: "Herramientas esenciales para comenzar en la carpintería. Incluye manual de técnicas básicas y proyectos para principiantes.",
      precio: "$45.000",
      imagen: "/placeholder.svg?height=300&width=400",
      alt: "Kit básico de herramientas de carpintería para principiantes"
    }
  ]

  return (
    <section id="productos" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-slate-800 mb-12">
          Nuestros Productos
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {productos.map((producto, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <img 
                src={producto.imagen || "/placeholder.svg"} 
                alt={producto.alt}
                className="w-full h-64 object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="text-2xl font-semibold text-slate-800 mb-4">
                  {producto.titulo}
                </h3>
                <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                  {producto.descripcion}
                </p>
                <p className="text-3xl font-bold text-green-600 mb-6">
                  {producto.precio}
                </p>
                <button className="bg-green-200 hover:bg-green-300 text-slate-800 font-semibold px-6 py-3 rounded-lg transition-all duration-300 w-full">
                  Comprar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
