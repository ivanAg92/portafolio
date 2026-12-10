import { useTema } from '../hooks/useTema'

function IconoSol() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  )
}

function IconoLuna() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M20.74 13.05A8.09 8.09 0 0 1 10.95 3.26a9.5 9.5 0 1 0 9.79 9.79Z" />
    </svg>
  )
}

// Botón de tema: el icono muestra el tema ACTUAL (luna = modo oscuro activo)
// y el aria-label describe la acción que ocurrirá al hacer clic (el modo al
// que se cambiará), siguiendo la convención habitual de estos controles.
function BotonTema() {
  const { tema, alternarTema } = useTema()
  const esOscuro = tema === 'dark'

  return (
    <button
      type="button"
      onClick={alternarTema}
      aria-label={esOscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      className="rounded-md p-2 text-texto-secundario transition-colors hover:text-acento focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acento"
    >
      {esOscuro ? <IconoLuna /> : <IconoSol />}
    </button>
  )
}

export default BotonTema
