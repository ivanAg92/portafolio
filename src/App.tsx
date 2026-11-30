import { experiencia } from './data/experiencia'
import { habilidades } from './data/habilidades'
import { perfil } from './data/perfil'
import { proyectos } from './data/proyectos'
import { useTextos } from './content/textos'

// Vista de verificación temporal: confirma que los datos de ejemplo cargan
// correctamente antes de construir los componentes visuales reales.
function App() {
  const t = useTextos()

  return (
    <main className="min-h-screen bg-fondo p-8 font-texto text-texto">
      <h1 className="font-titulo text-2xl text-acento">{t.secciones.proyectos}</h1>
      <p className="text-texto-secundario">{perfil.nombre}</p>
      <ul className="mt-4 list-disc pl-6">
        {proyectos.map((proyecto) => (
          <li key={proyecto.slug}>
            {proyecto.nombre} — {proyecto.estado}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-texto-secundario">
        Experiencia: {experiencia.length} · Categorías de habilidades: {habilidades.length}
      </p>
    </main>
  )
}

export default App
