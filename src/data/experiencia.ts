import type { ExperienciaLaboral } from '../types/experiencia'

export const experiencia: ExperienciaLaboral[] = [
  {
    id: 'grupo-salinas-gerente-desarrollo',
    empresa: 'Grupo Salinas',
    cargo: 'Gerente de Desarrollo',
    periodo: { inicio: '2023-05' },
    descripcion:
      'Pago de servicios, tiempo aire, paquetes de datos, divisas y servicios de impresión para Guatemala y Honduras en app digital, sucursal y agentes bancarios. Equipos de 8 a casi 20 personas.',
  },
  {
    id: 'grupo-salinas-desarrollador-full-stack',
    empresa: 'Grupo Salinas',
    cargo: 'Desarrollador Full Stack',
    periodo: { inicio: '2019-07', fin: '2023-05' },
    descripcion:
      'Angular y Java/Spring Boot en el área de crédito. Nuevas herramientas de originación que facilitaron el proceso y aumentaron los ingresos del área.',
  },
  {
    id: 'coinside-desarrollador-full-stack',
    empresa: 'Coinside',
    cargo: 'Desarrollador Full Stack',
    periodo: { inicio: '2017', fin: '2019-07' },
    descripcion: 'Primer rol en desarrollo: sistemas para el sector salud, de punta a punta.',
  },
]
