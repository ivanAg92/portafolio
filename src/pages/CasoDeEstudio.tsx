import { Link, useParams } from 'react-router-dom'
import { proyectos } from '../data/proyectos'
import { useTextos } from '../content/textos'
import { formatearPeriodo } from '../lib/fechas'
import { resolverCaptura } from '../lib/imagenes'
import DiagramaArquitectura from '../components/DiagramaArquitectura'
import BotonTema from '../components/BotonTema'
import NoEncontrado from './NoEncontrado'

function CasoDeEstudio() {
  const { slug } = useParams()
  const t = useTextos()
  const proyecto = proyectos.find((candidato) => candidato.slug === slug)

  if (!proyecto?.casoDeEstudio) {
    return <NoEncontrado />
  }

  const { casoDeEstudio } = proyecto
  const captura = resolverCaptura(proyecto.captura)

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/"
          className="font-etiqueta text-xs tracking-wide text-texto-secundario uppercase hover:text-acento"
        >
          ← {t.proyectos.volver}
        </Link>
        <div className="flex gap-4 text-sm">
          {proyecto.repoUrl && (
            <a
              href={proyecto.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="text-acento hover:underline"
            >
              {t.proyectos.verRepositorio}
            </a>
          )}
          {proyecto.demoUrl ? (
            <a
              href={proyecto.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="text-acento hover:underline"
            >
              {t.proyectos.verDemo}
            </a>
          ) : (
            <span
              aria-disabled
              title={t.proyectos.demoNoDisponible}
              className="cursor-not-allowed text-texto-secundario/50"
            >
              {t.proyectos.verDemo}
            </span>
          )}
          <BotonTema />
        </div>
      </div>

      <h1 className="mt-8 font-titulo text-3xl text-texto sm:text-4xl">{proyecto.nombre}</h1>
      <p className="mt-3 max-w-2xl text-lg text-texto-secundario">{proyecto.descripcionCorta}</p>

      <dl className="mt-8 grid grid-cols-2 gap-6 border-y border-borde py-6 sm:grid-cols-4">
        <div>
          <dt className="font-etiqueta text-xs text-texto-secundario uppercase">
            {t.casoDeEstudio.ficha.rol}
          </dt>
          <dd className="mt-1 text-sm text-texto">{casoDeEstudio.rol}</dd>
        </div>
        <div>
          <dt className="font-etiqueta text-xs text-texto-secundario uppercase">
            {t.casoDeEstudio.ficha.periodo}
          </dt>
          <dd className="mt-1 text-sm text-texto">{formatearPeriodo(casoDeEstudio.periodo)}</dd>
        </div>
        <div>
          <dt className="font-etiqueta text-xs text-texto-secundario uppercase">
            {t.casoDeEstudio.ficha.stack}
          </dt>
          <dd className="mt-1 text-sm text-texto">{proyecto.tecnologias.join(' · ')}</dd>
        </div>
        {casoDeEstudio.version && (
          <div>
            <dt className="font-etiqueta text-xs text-texto-secundario uppercase">
              {t.casoDeEstudio.ficha.version}
            </dt>
            <dd className="mt-1 text-sm text-texto">{casoDeEstudio.version}</dd>
          </div>
        )}
      </dl>

      {captura && (
        <img src={captura} alt="" className="mt-10 w-full rounded-lg border border-borde" />
      )}

      <section className="mt-12">
        <h2 className="font-titulo text-2xl text-texto">{t.casoDeEstudio.elProblema}</h2>
        <p className="mt-4 max-w-3xl text-texto-secundario">{casoDeEstudio.problema}</p>
      </section>

      <section className="mt-12">
        <h2 className="font-titulo text-2xl text-texto">{t.casoDeEstudio.arquitectura}</h2>
        <div className="mt-6">
          <DiagramaArquitectura arquitectura={casoDeEstudio.arquitectura} />
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-titulo text-2xl text-texto">{t.casoDeEstudio.decisionesTecnicas}</h2>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {casoDeEstudio.decisiones.map((decision) => (
            <div key={decision} className="rounded-lg border border-borde bg-tarjeta p-5">
              <p className="text-texto-secundario">{decision}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-titulo text-2xl text-texto">{t.casoDeEstudio.loQueAprendi}</h2>
        <ul className="mt-6 flex flex-col gap-3">
          {casoDeEstudio.aprendizajes.map((aprendizaje) => (
            <li key={aprendizaje} className="flex gap-3 text-texto-secundario">
              <span aria-hidden className="text-acento">
                ·
              </span>
              <span>{aprendizaje}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 mb-16">
        <h2 className="font-titulo text-2xl text-texto">{t.casoDeEstudio.siguientesPasos}</h2>
        <ul className="mt-6 flex flex-col gap-3">
          {casoDeEstudio.siguientesPasos.map((paso) => (
            <li key={paso} className="flex gap-3 text-texto-secundario">
              <span aria-hidden className="text-acento">
                ·
              </span>
              <span>{paso}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}

export default CasoDeEstudio
