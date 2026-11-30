import type { Periodo } from '../types/experiencia'

const MESES = [
  'ene.',
  'feb.',
  'mar.',
  'abr.',
  'may.',
  'jun.',
  'jul.',
  'ago.',
  'sep.',
  'oct.',
  'nov.',
  'dic.',
]

/** Acepta "AAAA-MM" o solo "AAAA" (cuando no se conoce el mes). */
export function formatearMes(fecha: string): string {
  const [anio, mes] = fecha.split('-')
  if (!mes) return anio
  return `${MESES[Number(mes) - 1]} ${anio}`
}

export function formatearPeriodo(periodo: Periodo): string {
  const inicio = formatearMes(periodo.inicio)
  const fin = periodo.fin ? formatearMes(periodo.fin) : 'Actualidad'
  return `${inicio} – ${fin}`
}
