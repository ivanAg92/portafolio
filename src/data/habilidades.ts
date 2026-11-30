import type { CategoriaHabilidades } from '../types/habilidad'

// 3 categorías = las 3 columnas de la sección de Habilidades.
export const habilidades: CategoriaHabilidades[] = [
  {
    id: 'backend',
    titulo: 'Backend',
    habilidades: ['Java', 'Spring Boot', 'Microservicios', 'JWT', 'PostgreSQL', 'Flyway'],
  },
  {
    id: 'frontend',
    titulo: 'Frontend',
    habilidades: ['Angular', 'React', 'TypeScript', 'Tailwind', 'Vite'],
  },
  {
    id: 'gestion-y-cloud',
    titulo: 'Gestión y cloud',
    habilidades: ['Git', 'Jira', 'Confluence', 'Scrum', 'Docker', 'AWS'],
  },
]
