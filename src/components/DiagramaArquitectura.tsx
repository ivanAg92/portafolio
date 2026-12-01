import { Fragment } from 'react'
import type { Arquitectura } from '../types/proyecto'

interface Props {
  arquitectura: Arquitectura
}

// Diagrama hecho enteramente con cajas (flex) y texto, a partir de los datos
// de Arquitectura: ningún proyecto necesita una imagen para mostrar su
// arquitectura, y cada uno puede tener capas/nodos/conexiones distintos.
function DiagramaArquitectura({ arquitectura }: Props) {
  const etiquetaDeNodo = new Map(
    arquitectura.capas.flatMap((capa) =>
      capa.nodos.map((nodo) => [nodo.id, nodo.etiqueta] as const),
    ),
  )

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-stretch">
        {arquitectura.capas.map((capa, indice) => (
          <Fragment key={capa.titulo}>
            <div className="flex flex-1 flex-col gap-3">
              <h3 className="font-etiqueta text-xs tracking-wide text-texto-secundario uppercase">
                {capa.titulo}
              </h3>
              <div className="flex flex-1 flex-col gap-3">
                {capa.nodos.map((nodo) => (
                  <div key={nodo.id} className="rounded-md border border-borde bg-tarjeta px-4 py-3">
                    <p className="font-titulo text-sm text-texto">{nodo.etiqueta}</p>
                    {nodo.descripcion && (
                      <p className="mt-1 text-xs text-texto-secundario">{nodo.descripcion}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
            {indice < arquitectura.capas.length - 1 && (
              <span
                aria-hidden
                className="hidden self-center font-etiqueta text-xl text-acento sm:block"
              >
                →
              </span>
            )}
          </Fragment>
        ))}
      </div>
      <ul className="flex flex-col gap-2">
        {arquitectura.conexiones.map((conexion) => (
          <li
            key={`${conexion.desde}-${conexion.hacia}-${conexion.etiqueta ?? ''}`}
            className="flex flex-wrap items-center gap-2 text-sm"
          >
            <span className="text-texto">{etiquetaDeNodo.get(conexion.desde)}</span>
            <span aria-hidden className="text-acento">
              →
            </span>
            <span className="text-texto">{etiquetaDeNodo.get(conexion.hacia)}</span>
            {conexion.etiqueta && (
              <span className="rounded border border-borde px-2 py-0.5 font-etiqueta text-[0.65rem] tracking-wide text-texto-secundario uppercase">
                {conexion.etiqueta}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default DiagramaArquitectura
