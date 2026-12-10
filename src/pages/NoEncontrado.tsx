import { Link } from 'react-router-dom'
import { useTextos } from '../content/textos'
import BotonTema from '../components/BotonTema'

function NoEncontrado() {
  const t = useTextos()

  return (
    <main className="relative mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-6 text-center">
      <div className="absolute top-6 right-6">
        <BotonTema />
      </div>
      <p className="font-etiqueta text-xs tracking-widest text-acento uppercase">404</p>
      <h1 className="mt-4 font-titulo text-3xl text-texto">{t.error404.titulo}</h1>
      <p className="mt-3 text-texto-secundario">{t.error404.mensaje}</p>
      <Link to="/" className="mt-8 text-acento hover:underline">
        {t.error404.volver}
      </Link>
    </main>
  )
}

export default NoEncontrado
