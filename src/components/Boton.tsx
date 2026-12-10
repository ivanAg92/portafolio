import type { ComponentPropsWithoutRef, ComponentType, ElementType, ReactNode } from 'react'

type Variante = 'primario' | 'secundario'

const CLASES_BASE =
  'inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acento'

const CLASES_VARIANTE: Record<Variante, string> = {
  primario: 'bg-acento text-sobre-acento hover:brightness-90',
  secundario: 'border border-borde text-texto hover:border-acento hover:text-acento',
}

type BotonProps<T extends ElementType> = {
  as?: T
  variante?: Variante
  className?: string
  children: ReactNode
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'children' | 'className'>

// Componente polimórfico: por defecto renderiza un <button>, pero acepta
// as="a" (enlace externo) o as={Link} de react-router (navegación interna
// sin recarga) — un mismo componente visual cubre los tres casos reales del
// sitio. Las variantes solo usan tokens de color (acento, sobre-acento,
// borde, texto), nunca hex, igual que el resto del sitio.
function Boton<T extends ElementType = 'button'>({
  as,
  variante = 'secundario',
  className = '',
  children,
  ...props
}: BotonProps<T>) {
  const clases = `${CLASES_BASE} ${CLASES_VARIANTE[variante]} ${className}`.trim()

  // TypeScript no puede resolver las props de un elemento genérico T aquí
  // adentro (solo en el sitio de la llamada, donde T sí es concreto), así
  // que se relaja el tipo únicamente en esta variable de render. Quien use
  // <Boton as="a" .../> o <Boton as={Link} .../> sigue recibiendo el chequeo
  // de tipos completo para esas props en el sitio de la llamada.
  const Componente = (as ?? 'button') as ComponentType<Record<string, unknown>>

  return (
    <Componente className={clases} {...props}>
      {children}
    </Componente>
  )
}

export default Boton
