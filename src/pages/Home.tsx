import Header from '../components/Header'
import Hero from '../components/Hero'
import SobreMi from '../components/SobreMi'
import Experiencia from '../components/Experiencia'
import Proyectos from '../components/Proyectos'
import Habilidades from '../components/Habilidades'
import Contacto from '../components/Contacto'

function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <SobreMi />
        <Experiencia />
        <Proyectos />
        <Habilidades />
        <Contacto />
      </main>
    </>
  )
}

export default Home
