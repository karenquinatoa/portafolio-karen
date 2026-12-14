import "./Hero.css"
import fotoHero from "../assets/main.png"

const Hero = () => {
  return (
    <section className="hero" id="inicio">
      <div className="hero__texto">
        <p className="hero__etiqueta">PORTAFOLIO PERSONAL / 2026</p>
        <h1 className="hero__titulo">
          Hola, soy <br />
          Karen Quinatoa
        </h1>
        <span className="hero__rol">Estudiante de Desarrollo de Software</span>
        <p className="hero__descripcion">
          Transformo ideas en experiencias digitales. <br />
          Aprendiendo, creando y construyendo para la web.
        </p>
        <a href="#proyectos" className="hero__enlace">
          EXPLORA MIS PROYECTOS <span>↓</span>
        </a>
      </div>
      <div className="hero__imagen">
        <img src={fotoHero} alt="Retrato de Karen Quinatoa" />
      </div>
    </section>
  )
}

export default Hero