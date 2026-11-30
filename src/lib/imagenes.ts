// Mapa de todas las imágenes bajo src/assets/proyectos/ a su URL final, resuelto
// una sola vez en build time por Vite (import.meta.glob). Así, agregar una
// captura nueva es copiar el archivo y escribir su ruta en data/proyectos.ts:
// ningún componente ni import necesita tocarse.
const capturas = import.meta.glob<string>('/src/assets/proyectos/**/*.{png,jpg,jpeg,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})

export function resolverCaptura(captura?: string): string | undefined {
  if (!captura) return undefined
  return capturas[`/src/assets/proyectos/${captura}`]
}
