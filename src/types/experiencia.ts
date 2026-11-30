export interface Periodo {
  /** Formato "AAAA-MM", o "AAAA" si no se conoce el mes. */
  inicio: string
  /** Mismo formato que inicio. Si no hay fin, se interpreta como "actualidad". */
  fin?: string
}

export interface ExperienciaLaboral {
  id: string
  empresa: string
  cargo: string
  periodo: Periodo
  ubicacion?: string
  descripcion: string
  logros?: string[]
  tecnologias?: string[]
}
