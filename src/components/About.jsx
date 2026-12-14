import "./About.css"
import fotoAbout from "../assets/foto-hero.png"

const About = () => {
  return (
    <section className="about" id="sobre-mi">
      <div className="about__foto">
        <img src={fotoAbout} alt="Karen Quinatoa" />
      </div>
      <div className="about__texto">
        <p className="about__etiqueta">01 / SOBRE MÍ</p>
        <h2 className="about__titulo">¿Quién soy?</h2>
        <p className="about__parrafo">
          Soy Karen Quinatoa, estudiante de Desarrollo de Software. Me gusta
          entender cómo funcionan las cosas y convertir lo que aprendo en
          soluciones útiles y sencillas.
        </p>
      </div>
    </section>
  )
}

export default About