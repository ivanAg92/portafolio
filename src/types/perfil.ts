export interface DatoDestacado {
  valor: string
  etiqueta: string
}

export interface Perfil {
  nombre: string
  frase: string
  /** Los 3 datos rápidos del hero (ej. "~10 años", "Equipos de ~20"). */
  datosDestacados: DatoDestacado[]
  sobreMi: string[]
  contacto: {
    email: string
    linkedinUrl?: string
    githubUrl?: string
  }
}
