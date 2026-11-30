import { habilidades } from '../data/habilidades'
import { useTextos } from '../content/textos'

function Habilidades() {
  const t = useTextos()

  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <h2 className="font-titulo text-2xl text-texto">{t.secciones.habilidades}</h2>
      <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-3">
        {habilidades.map((categoria) => (
          <div key={categoria.id}>
            <h3 className="font-etiqueta text-xs tracking-wide text-acento uppercase">
              {categoria.titulo}
            </h3>
            <ul className="mt-3 flex flex-col gap-2 text-texto-secundario">
              {categoria.habilidades.map((habilidad) => (
                <li key={habilidad}>{habilidad}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Habilidades
