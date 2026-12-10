export type Idioma = 'es' | 'en'

interface Textos {
  nav: {
    sobreMi: string
    experiencia: string
    proyectos: string
    contacto: string
  }
  hero: {
    verProyectos: string
  }
  proyectos: {
    enConstruccion: string
    verRepositorio: string
    verDemo: string
    demoNoDisponible: string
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
  casoDeEstudio: {
    ficha: {
      rol: string
      periodo: string
      stack: string
      version: string
    }
    elProblema: string
    arquitectura: string
    decisionesTecnicas: string
    loQueAprendi: string
    siguientesPasos: string
  }
  error404: {
    titulo: string
    mensaje: string
    volver: string
  }
}

const es: Textos = {
  nav: {
    sobreMi: 'Sobre mí',
    experiencia: 'Experiencia',
    proyectos: 'Proyectos',
    contacto: 'Contacto',
  },
  hero: {
    verProyectos: 'Ver proyectos',
  },
  proyectos: {
    enConstruccion: 'En construcción',
    verRepositorio: 'Ver repositorio',
    verDemo: 'Ver demo',
    demoNoDisponible: 'Demo no disponible',
    verCasoDeEstudio: 'Leer caso de estudio',
    volver: 'Volver al portafolio',
  },
  secciones: {
    sobreMi: 'Sobre mí',
    experiencia: 'Experiencia',
    proyectos: 'Proyectos',
    habilidades: 'Habilidades',
    contacto: 'Contacto',
  },
  casoDeEstudio: {
    ficha: {
      rol: 'Rol',
      periodo: 'Periodo',
      stack: 'Stack',
      version: 'Versión',
    },
    elProblema: 'El problema',
    arquitectura: 'Arquitectura',
    decisionesTecnicas: 'Decisiones técnicas',
    loQueAprendi: 'Lo que aprendí',
    siguientesPasos: 'Siguientes pasos',
  },
  error404: {
    titulo: 'Página no encontrada',
    mensaje: 'El proyecto que buscas no existe o todavía no tiene caso de estudio.',
    volver: 'Ir al inicio',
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
