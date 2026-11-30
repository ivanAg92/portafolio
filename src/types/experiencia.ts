export interface Periodo {
  inicio: string
  /** Si no hay fin, se interpreta como el puesto/rol actual. */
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
