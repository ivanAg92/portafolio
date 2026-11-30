export type EstadoProyecto = 'destacado' | 'en-construccion' | 'publicado'

export interface CasoDeEstudio {
  problema: string
  arquitectura: string
  decisiones: string[]
  aprendizajes: string[]
  siguientesPasos: string[]
}

export interface Proyecto {
  slug: string
  nombre: string
  estado: EstadoProyecto
  etiqueta: string
  descripcionCorta: string
  tecnologias: string[]
  repoUrl?: string
  demoUrl?: string
  captura?: string
  casoDeEstudio?: CasoDeEstudio
}
