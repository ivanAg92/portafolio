import { useCallback, useState } from 'react'

export type Tema = 'light' | 'dark'

const CLAVE_LOCALSTORAGE = 'portafolio-tema'

// Debe coincidir con el script inline de index.html: misma clave, misma
// prioridad (localStorage, luego preferencia del sistema). Así el estado
// inicial de React siempre coincide con lo que ese script ya pintó, sin
// necesidad de leerlo de vuelta del DOM.
function resolverTemaInicial(): Tema {
  const guardado = localStorage.getItem(CLAVE_LOCALSTORAGE)
  if (guardado === 'light' || guardado === 'dark') return guardado

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function useTema() {
  const [tema, setTema] = useState<Tema>(resolverTemaInicial)

  const alternarTema = useCallback(() => {
    setTema((actual) => {
      const siguiente: Tema = actual === 'dark' ? 'light' : 'dark'
      // Se actualiza el DOM aquí mismo (no en un useEffect aparte) para que
      // el cambio visual ocurra en el mismo evento que el clic, sin un
      // re-render de por medio.
      document.documentElement.setAttribute('data-theme', siguiente)
      localStorage.setItem(CLAVE_LOCALSTORAGE, siguiente)
      return siguiente
    })
  }, [])

  return { tema, alternarTema }
}
