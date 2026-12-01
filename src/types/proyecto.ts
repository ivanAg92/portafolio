import type { Periodo } from './experiencia'

export type EstadoProyecto = 'destacado' | 'en-construccion' | 'publicado'

export interface NodoArquitectura {
  id: string
  etiqueta: string
  descripcion?: string
}

/** Columna del diagrama (ej. "Cliente", "Servicios", "Datos"). */
export interface CapaArquitectura {
  titulo: string
  nodos: NodoArquitectura[]
}

export interface ConexionArquitectura {
  /** id de NodoArquitectura */
  desde: string
  /** id de NodoArquitectura */
  hacia: string
  etiqueta?: string
}

export interface Arquitectura {
  capas: CapaArquitectura[]
  conexiones: ConexionArquitectura[]
}

export interface CasoDeEstudio {
  rol: string
  periodo: Periodo
  version?: string
  problema: string
  arquitectura: Arquitectura
  decisiones: string[]
  aprendizajes: string[]
  siguientesPasos: string[]
}

export interface Proyecto {
  slug: string
  nombre: string
  estado: EstadoProyecto
  /** Orden de aparición en el inicio y en la cuadrícula (ascendente). */
  orden: number
  etiqueta: string
  descripcionCorta: string
  tecnologias: string[]
  repoUrl?: string
  demoUrl?: string
  /** Ruta relativa a src/assets/proyectos/, ej. "presupuestos-app/tema-oscuro.jpeg". */
  captura?: string
  casoDeEstudio?: CasoDeEstudio
}
