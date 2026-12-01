import type { Proyecto } from '../types/proyecto'

export const proyectos: Proyecto[] = [
  {
    slug: 'presupuestos-app',
    nombre: 'Presupuestos App',
    estado: 'destacado',
    orden: 1,
    etiqueta: 'Microservicios',
    descripcionCorta:
      'Control de gastos por categoría con periodos reales y metas de ahorro, construido como un sistema de microservicios con autenticación JWT y despliegue en la nube.',
    tecnologias: ['React', 'TypeScript', 'Java', 'Spring Boot', 'PostgreSQL', 'Docker'],
    repoUrl: 'https://github.com/ivanAg92/presupuestos-app',
    captura: 'presupuestos-app/tema-oscuro.jpeg',
    casoDeEstudio: {
      rol: 'Diseño y desarrollo full stack',
      periodo: { inicio: '2026-08' },
      version: 'v0.2.1',
      problema:
        'Quería controlar mis gastos por categoría con periodos reales —quincenas de nómina, rangos libres— y apartar dinero para metas sin perder la cuenta de lo que entra y sale. Y quería construirlo como se construye en la industria: servicios independientes, autenticación real y despliegue en la nube.',
      arquitectura: {
        capas: [
          {
            titulo: 'Cliente',
            nodos: [{ id: 'frontend', etiqueta: 'Frontend', descripcion: 'React' }],
          },
          {
            titulo: 'Servicios',
            nodos: [
              { id: 'usuarios', etiqueta: 'usuarios' },
              { id: 'presupuestos', etiqueta: 'presupuestos' },
              { id: 'transacciones', etiqueta: 'transacciones' },
            ],
          },
          {
            titulo: 'Datos',
            nodos: [
              { id: 'bd-usuarios', etiqueta: 'PostgreSQL', descripcion: 'usuarios · Flyway' },
              { id: 'bd-presupuestos', etiqueta: 'PostgreSQL', descripcion: 'presupuestos · Flyway' },
              { id: 'bd-transacciones', etiqueta: 'PostgreSQL', descripcion: 'transacciones · Flyway' },
            ],
          },
        ],
        conexiones: [
          { desde: 'frontend', hacia: 'usuarios', etiqueta: 'JWT' },
          { desde: 'frontend', hacia: 'presupuestos', etiqueta: 'JWT' },
          { desde: 'frontend', hacia: 'transacciones', etiqueta: 'JWT' },
          { desde: 'presupuestos', hacia: 'transacciones', etiqueta: 'reenvía JWT' },
          { desde: 'usuarios', hacia: 'bd-usuarios' },
          { desde: 'presupuestos', hacia: 'bd-presupuestos' },
          { desde: 'transacciones', hacia: 'bd-transacciones' },
        ],
      },
      decisiones: [
        'JWT validado en cada servicio: un solo emisor; los demás verifican la firma localmente, sin un punto único de falla en cada petición.',
        'Degradar al leer, rechazar al escribir: si un resumen no puede calcularse responde calculoDisponible: false en vez de un 0 engañoso; un retiro sin saldo verificable se rechaza (503).',
        'Flyway sobre una base con datos: baseline del esquema existente más migraciones versionadas, probadas también contra una base vacía.',
        'Timeouts que no mienten: un retiro con timeout se reporta como "resultado incierto", cubierto con pruebas que simulan cada falla de red.',
      ],
      aprendizajes: [
        'Probar como usuario encuentra lo que el código no: un aporte editable dejaba una meta en saldo negativo.',
        'Hibernate ddl-auto=update solo agrega; nunca altera ni borra; las migraciones reales piden Flyway.',
        'Programar con IA exige revisar cada plan: las mejores correcciones salieron de cuestionarlo antes de aprobar.',
      ],
      siguientesPasos: [
        'Despliegue en AWS (ECR, App Runner, RDS)',
        'Protección de movimientos de metas en el backend',
        'Idempotencia en retiros y Circuit Breaker',
        'CI/CD con GitHub Actions',
      ],
    },
  },
  {
    slug: 'proyecto-en-construccion-1',
    nombre: 'Proyecto en construcción 1',
    estado: 'en-construccion',
    orden: 2,
    etiqueta: 'IA',
    descripcionCorta: 'PENDIENTE: descripción corta del proyecto (placeholder).',
    tecnologias: ['PENDIENTE'],
  },
  {
    slug: 'proyecto-en-construccion-2',
    nombre: 'Proyecto en construcción 2',
    estado: 'en-construccion',
    orden: 3,
    etiqueta: 'PENDIENTE',
    descripcionCorta: 'PENDIENTE: descripción corta del proyecto (placeholder).',
    tecnologias: ['PENDIENTE'],
  },
]
