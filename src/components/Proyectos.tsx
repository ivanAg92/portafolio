import { proyectos } from '../data/proyectos'
import { useTextos } from '../content/textos'
import TarjetaProyecto from './TarjetaProyecto'

function Proyectos() {
  const t = useTextos()
  const ordenados = [...proyectos].sort((a, b) => a.orden - b.orden)
  const destacado = ordenados.find((proyecto) => proyecto.estado === 'destacado')
  const resto = ordenados.filter((proyecto) => proyecto !== destacado)

  return (
    <section id="proyectos" className="mx-auto max-w-5xl px-6 py-16">
      <h2 className="font-titulo text-2xl text-texto">{t.secciones.proyectos}</h2>
      <div className="mt-8 flex flex-col gap-6">
        {destacado && <TarjetaProyecto proyecto={destacado} destacada />}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {resto.map((proyecto) => (
            <TarjetaProyecto key={proyecto.slug} proyecto={proyecto} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Proyectos
