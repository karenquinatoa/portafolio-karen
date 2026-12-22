import { useState } from "react"
import "./Projects.css"
import img1 from "../assets/proyecto-1.png"
import img2 from "../assets/proyecto-2.png"
import img3 from "../assets/proyecto-3.png"
import img4 from "../assets/proyecto-4.png"
import img5 from "../assets/proyecto-5.png"

const proyectos = [
  {
    nombre: "Electrostation",
    categoria: "Web",
    descripcion: "Página web para electrolineras con HTML y CSS.",
    imagen: img3,
  },
  {
    nombre: "TuTi",
    categoria: "Web",
    descripcion: "Página web con header, menú y footer en columnas.",
    imagen: img5,
  },
  {
    nombre: "SparkYourPath",
    categoria: "Web",
    descripcion: "Proyecto grupal en React con Vite, desplegado en Netlify.",
    imagen: img4,
  },
  {
    nombre: "Sistema de envíos",
    categoria: "Java",
    descripcion: "Examen práctico de programación orientada a objetos en Java.",
    imagen: img2,
  },
  {
    nombre: "Base de datos de zapatería",
    categoria: "Base de datos",
    descripcion: "Diseño y consultas en SQL Server para una zapatería.",
    imagen: img1,
  },
]

const filtros = ["Todos", "Web", "Java", "Base de datos"]

const Projects = () => {
  const [filtroActivo, setFiltroActivo] = useState("Todos")

  const proyectosVisibles =
    filtroActivo === "Todos"
      ? proyectos
      : proyectos.filter((p) => p.categoria === filtroActivo)

  return (
    <section className="projects" id="proyectos">
      <p className="projects__etiqueta">02 / PROYECTOS</p>
      <h2 className="projects__titulo">Mis proyectos</h2>

      <div className="projects__filtros">
        {filtros.map((filtro) => (
          <button
            key={filtro}
            className={
              filtro === filtroActivo
                ? "projects__filtro projects__filtro--activo"
                : "projects__filtro"
            }
            onClick={() => setFiltroActivo(filtro)}
          >
            {filtro}
          </button>
        ))}
      </div>

      <div className="projects__grid">
        {proyectosVisibles.map((proyecto) => (
          <div key={proyecto.nombre} className="proyecto">
            <div className="proyecto__imagen">
              <img src={proyecto.imagen} alt={proyecto.nombre} />
              <div className="proyecto__overlay">
                <span>Ver proyecto</span>
              </div>
            </div>
            <div className="proyecto__info">
              <h3 className="proyecto__nombre">{proyecto.nombre}</h3>
              <span className="proyecto__categoria">{proyecto.categoria}</span>
              <p className="proyecto__descripcion">{proyecto.descripcion}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects