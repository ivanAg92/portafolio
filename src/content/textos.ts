export type Idioma = 'es' | 'en'

interface Textos {
  nav: {
    sobreMi: string
    experiencia: string
    proyectos: string
    contacto: string
  }
  proyectos: {
    enConstruccion: string
    verRepositorio: string
    verDemo: string
    verCasoDeEstudio: string
    volver: string
  }
  secciones: {
    sobreMi: string
    experiencia: string
    proyectos: string
    habilidades: string
    contacto: string
  }
}

const es: Textos = {
  nav: {
    sobreMi: 'Sobre mí',
    experiencia: 'Experiencia',
    proyectos: 'Proyectos',
    contacto: 'Contacto',
  },
  proyectos: {
    enConstruccion: 'En construcción',
    verRepositorio: 'Ver repositorio',
    verDemo: 'Ver demo',
    verCasoDeEstudio: 'Ver caso de estudio',
    volver: 'Volver a proyectos',
  },
  secciones: {
    sobreMi: 'Sobre mí',
    experiencia: 'Experiencia',
    proyectos: 'Proyectos',
    habilidades: 'Habilidades',
    contacto: 'Contacto',
  },
}

// Solo "es" está implementado por ahora. Cuando se agregue inglés, basta con
// añadir la clave "en" aquí: ningún componente necesita cambiar porque todos
// leen los textos a través de useTextos().
const textosPorIdioma: Partial<Record<Idioma, Textos>> = { es }

const IDIOMA_ACTUAL: Idioma = 'es'

export function useTextos(): Textos {
  return textosPorIdioma[IDIOMA_ACTUAL] ?? es
}
