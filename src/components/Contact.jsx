import "./Contact.css"

const Contact = () => {
  return (
    <section className="contact" id="contacto">
      <div className="contact__izquierda">
        <p className="contact__etiqueta">03 / CONTACTO</p>
        <h2 className="contact__titulo">
          ¿Creamos algo <br />
          juntos?
        </h2>
        <p className="contact__texto">
          Siempre hay una buena idea por compartir.
        </p>
      </div>

      <div className="contact__derecha">
        <p className="contact__correo">karen.quinatoa@epn.edu.ec</p>
        <div className="contact__linea"></div>
        <div className="contact__redes">
          <span className="contact__red">GitHub ↗</span>
          <span className="contact__red">LinkedIn ↗</span>
        </div>
        <p className="contact__nota">Perfiles por añadir</p>
      </div>
    </section>
  )
}

export default Contact