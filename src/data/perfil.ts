import type { Perfil } from '../types/perfil'

export const perfil: Perfil = {
  nombre: 'Iván Arguello',
  etiqueta: 'Gerente de Desarrollo · Full Stack · Ciudad de México',
  frase:
    'Lidero equipos que construyen pagos y servicios financieros para Guatemala y Honduras, y sigo escribiendo código: microservicios, React y cloud.',
  datosDestacados: [
    { valor: '~10 años', etiqueta: 'en desarrollo de software' },
    { valor: '≈20', etiqueta: 'personas en el equipo más grande' },
    { valor: '2 países', etiqueta: 'Guatemala y Honduras' },
  ],
  sobreMi: [
    'Ingeniero en Sistemas. Empecé como desarrollador full stack en sistemas para el sector salud y crecí en el sector financiero, primero desarrollando herramientas de originación de crédito y hoy como Gerente de Desarrollo en Grupo Salinas.',
    'Mi fortaleza es unir negocio y técnica: planeo entregas y despliegues, acompaño decisiones de arquitectura y hablo el mismo idioma que mi equipo. Me mantengo activo con proyectos propios, construidos con asistencia de IA.',
  ],
  contacto: {
    mensaje:
      'Abierto a roles que combinen liderazgo y técnica: Technical Project Manager, líder técnico o Engineering Manager en entornos cloud.',
    linkedinUrl: 'https://www.linkedin.com/in/ivan-arguello-dev',
    githubUrl: 'https://github.com/ivanAg92',
  },
}
