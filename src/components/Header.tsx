import { perfil } from '../data/perfil'
import { useTextos } from '../content/textos'
import BotonTema from './BotonTema'

const ENLACES = [
  { href: '#sobre-mi', clave: 'sobreMi' },
  { href: '#experiencia', clave: 'experiencia' },
  { href: '#proyectos', clave: 'proyectos' },
  { href: '#contacto', clave: 'contacto' },
] as const

function Header() {
  const t = useTextos()

  return (
    <header className="sticky top-0 z-10 border-b border-borde bg-fondo/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <span className="font-titulo text-lg text-texto">{perfil.nombre}</span>
        <div className="flex items-center gap-6">
          <nav className="flex flex-wrap gap-6 font-etiqueta text-xs tracking-wide text-texto-secundario uppercase">
            {ENLACES.map((enlace) => (
              <a key={enlace.href} href={enlace.href} className="hover:text-acento">
                {t.nav[enlace.clave]}
              </a>
            ))}
          </nav>
          <BotonTema />
        </div>
      </div>
    </header>
  )
}

export default Header
