import { perfil } from '../data/perfil'
import { useTextos } from '../content/textos'
import Boton from './Boton'

function Hero() {
  const t = useTextos()

  return (
    <section className="mx-auto max-w-5xl px-6 py-20">
      <p className="font-etiqueta text-xs tracking-widest text-acento uppercase">
        {perfil.etiqueta}
      </p>
      <h1 className="mt-4 font-titulo text-4xl text-texto sm:text-5xl">{perfil.nombre}</h1>
      <p className="mt-6 max-w-2xl text-lg text-texto-secundario">{perfil.frase}</p>
      <Boton as="a" href="#proyectos" variante="primario" className="mt-8">
        {t.hero.verProyectos}
      </Boton>
      <dl className="mt-10 flex flex-col gap-6 sm:flex-row sm:gap-12">
        {perfil.datosDestacados.map((dato) => (
          <div key={dato.etiqueta}>
            <dt className="font-titulo text-3xl text-acento">{dato.valor}</dt>
            <dd className="font-etiqueta text-xs tracking-wide text-texto-secundario uppercase">
              {dato.etiqueta}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default Hero
