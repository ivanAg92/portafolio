import { perfil } from '../data/perfil'
import { useTextos } from '../content/textos'

function SobreMi() {
  const t = useTextos()

  return (
    <section id="sobre-mi" className="mx-auto max-w-5xl px-6 py-16">
      <h2 className="font-titulo text-2xl text-texto">{t.secciones.sobreMi}</h2>
      <div className="mt-6 flex max-w-2xl flex-col gap-4 text-texto-secundario">
        {perfil.sobreMi.map((parrafo) => (
          <p key={parrafo}>{parrafo}</p>
        ))}
      </div>
    </section>
  )
}

export default SobreMi
