import { Link } from "react-router-dom"
import "./Navbar.css"

const Navbar = () => {
  return (
    <header className="navbar">
      <a href="#inicio" className="navbar__logo">KAREN.</a>
      <nav className="navbar__menu">
        <a href="#inicio" className="navbar__link navbar__link--activo">Inicio</a>
        <a href="#sobre-mi" className="navbar__link">Sobre mí</a>
        <a href="#proyectos" className="navbar__link">Proyectos</a>
        <a href="#contacto" className="navbar__link">Contacto</a>
        <Link to="/login" className="navbar__boton">Iniciar sesión</Link>
      </nav>
    </header>
  )
}

export default Navbar