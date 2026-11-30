import type { Proyecto } from '../types/proyecto'

export const proyectos: Proyecto[] = [
  {
    slug: 'presupuestos-app',
    nombre: 'Presupuestos App',
    estado: 'destacado',
    etiqueta: 'Microservicios',
    descripcionCorta:
      'Aplicación de presupuestos personales construida con una arquitectura de microservicios.',
    tecnologias: ['React', 'TypeScript', 'Node.js', 'Docker'],
    repoUrl: 'https://github.com/ivanAg92/presupuestos-app',
    casoDeEstudio: {
      problema: 'PENDIENTE: texto del problema que resuelve el proyecto.',
      arquitectura: 'PENDIENTE: descripción de la arquitectura (servicios, comunicación, infraestructura).',
      decisiones: ['PENDIENTE: decisión técnica 1 y por qué se tomó.'],
      aprendizajes: ['PENDIENTE: aprendizaje clave 1.'],
      siguientesPasos: ['PENDIENTE: próximo paso 1.'],
    },
  },
  {
    slug: 'proyecto-en-construccion-1',
    nombre: 'Proyecto en construcción 1',
    estado: 'en-construccion',
    etiqueta: 'IA',
    descripcionCorta: 'PENDIENTE: descripción corta del proyecto (placeholder).',
    tecnologias: ['PENDIENTE'],
  },
  {
    slug: 'proyecto-en-construccion-2',
    nombre: 'Proyecto en construcción 2',
    estado: 'en-construccion',
    etiqueta: 'PENDIENTE',
    descripcionCorta: 'PENDIENTE: descripción corta del proyecto (placeholder).',
    tecnologias: ['PENDIENTE'],
  },
]
