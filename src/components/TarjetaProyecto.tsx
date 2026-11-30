import { Link } from 'react-router-dom'
import type { Proyecto } from '../types/proyecto'
import { useTextos } from '../content/textos'
import { resolverCaptura } from '../lib/imagenes'

interface Props {
  proyecto: Proyecto
  destacada?: boolean
}

function TarjetaProyecto({ proyecto, destacada = false }: Props) {
  const t = useTextos()
  const enConstruccion = proyecto.estado === 'en-construccion'
  const captura = resolverCaptura(proyecto.captura)

  return (
    <article
      className={`flex flex-col gap-4 rounded-lg border bg-tarjeta p-6 ${
        enConstruccion ? 'border-dashed border-borde' : 'border-solid border-borde'
      } ${destacada ? 'sm:flex-row sm:gap-8' : ''}`}
    >
      {captura && (
        <img
          src={captura}
          alt=""
          className={`rounded-md object-cover ${destacada ? 'w-full sm:w-80' : 'w-full'}`}
        />
      )}
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-etiqueta text-xs tracking-wide text-acento uppercase">
            {proyecto.etiqueta}
          </span>
          {enConstruccion && (
            <span className="font-etiqueta text-xs tracking-wide text-texto-secundario uppercase">
              {t.proyectos.enConstruccion}
            </span>
          )}
        </div>
        <h3 className="font-titulo text-xl text-texto">{proyecto.nombre}</h3>
        <p className="text-texto-secundario">{proyecto.descripcionCorta}</p>
        <ul className="flex flex-wrap gap-2 font-etiqueta text-xs tracking-wide text-texto-secundario uppercase">
          {proyecto.tecnologias.map((tecnologia) => (
            <li key={tecnologia} className="rounded border border-borde px-2 py-1">
              {tecnologia}
            </li>
          ))}
        </ul>
        {!enConstruccion && (
          <div className="mt-2 flex flex-wrap gap-4 text-sm">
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
            {proyecto.demoUrl && (
              <a
                href={proyecto.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="text-acento hover:underline"
              >
                {t.proyectos.verDemo}
              </a>
            )}
            {proyecto.casoDeEstudio && (
              <Link to={`/proyectos/${proyecto.slug}`} className="text-acento hover:underline">
                {t.proyectos.verCasoDeEstudio}
              </Link>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

export default TarjetaProyecto
