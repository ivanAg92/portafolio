import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// React Router no resetea el scroll entre navegaciones (a diferencia de una
// carga de página normal). Este componente no renderiza nada: solo escucha
// el pathname y sube la página al cambiar de ruta.
function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

export default ScrollToTop
