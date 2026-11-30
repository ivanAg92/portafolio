import type { CategoriaHabilidades } from '../types/habilidad'

// 3 categorías = las 3 columnas de la sección de Habilidades.
export const habilidades: CategoriaHabilidades[] = [
  {
    id: 'frontend',
    titulo: 'Frontend',
    habilidades: ['React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    titulo: 'Backend',
    habilidades: ['Node.js', 'PENDIENTE'],
  },
  {
    id: 'infraestructura',
    titulo: 'Infraestructura',
    habilidades: ['Docker', 'AWS (S3, CloudFront)', 'PENDIENTE'],
  },
]
