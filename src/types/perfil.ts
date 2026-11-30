export interface DatoDestacado {
  valor: string
  etiqueta: string
}

export interface Perfil {
  nombre: string
  /** Subtítulo corto del hero (rol · especialidad · ubicación). */
  etiqueta: string
  frase: string
  /** Los 3 datos rápidos del hero (ej. "~10 años", "Equipos de ~20"). */
  datosDestacados: DatoDestacado[]
  sobreMi: string[]
  contacto: {
    mensaje: string
    email?: string
    linkedinUrl?: string
    githubUrl?: string
  }
}
