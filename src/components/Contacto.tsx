import { perfil } from '../data/perfil'
import { useTextos } from '../content/textos'

function Contacto() {
  const t = useTextos()

  return (
    <section id="contacto" className="mx-auto max-w-5xl px-6 py-16">
      <h2 className="font-titulo text-2xl text-texto">{t.secciones.contacto}</h2>
      <p className="mt-4 max-w-2xl text-texto-secundario">{perfil.contacto.mensaje}</p>
      <div className="mt-6 flex flex-wrap gap-6 font-etiqueta text-sm tracking-wide uppercase">
        {perfil.contacto.email && (
          <a href={`mailto:${perfil.contacto.email}`} className="text-acento hover:underline">
            {perfil.contacto.email}
          </a>
        )}
        {perfil.contacto.linkedinUrl && (
          <a
            href={perfil.contacto.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="text-acento hover:underline"
          >
            LinkedIn
          </a>
        )}
        {perfil.contacto.githubUrl && (
          <a
            href={perfil.contacto.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="text-acento hover:underline"
          >
            GitHub
          </a>
        )}
      </div>
    </section>
  )
}

export default Contacto
