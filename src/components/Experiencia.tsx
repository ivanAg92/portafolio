import { experiencia } from '../data/experiencia'
import { useTextos } from '../content/textos'
import { formatearPeriodo } from '../lib/fechas'

function Experiencia() {
  const t = useTextos()
  const ordenada = [...experiencia].sort((a, b) => b.periodo.inicio.localeCompare(a.periodo.inicio))

  return (
    <section id="experiencia" className="mx-auto max-w-5xl px-6 py-16">
      <h2 className="font-titulo text-2xl text-texto">{t.secciones.experiencia}</h2>
      <ol className="mt-8 flex flex-col gap-8 border-l border-borde pl-6">
        {ordenada.map((item) => (
          <li key={item.id} className="relative">
            <span className="absolute top-1.5 -left-[29px] h-3 w-3 rounded-full bg-acento" />
            <p className="font-etiqueta text-xs tracking-wide text-texto-secundario uppercase">
              {formatearPeriodo(item.periodo)}
            </p>
            <h3 className="mt-1 font-titulo text-lg text-texto">
              {item.cargo} · {item.empresa}
            </h3>
            <p className="mt-2 max-w-2xl text-texto-secundario">{item.descripcion}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Experiencia
