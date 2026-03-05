import React from "react";
import "./ContactInfo.css";

function ContactInfo() {
  return (
    <section className="contact-section">
      <h2>Contacto</h2>
      <p>Puedes contactarme a través de las siguientes plataformas.</p>

      <div className="contact-cards">

        {/* Card Email */}
        <div className="contact-card">
          <h3>Email</h3>
          <p>carloscardoso.inf@gmail.com</p>
          <a href="mailto:carloscardoso.inf@gmail.com" className="contact-btn">
            Enviar correo
          </a>
        </div>

        {/* Card Instagram */}
        <div className="contact-card">
          <h3>Instagram</h3>

          <a
            href="https://www.instagram.com/cardoso_18/"
            target="_blank"
            rel="noopener noreferrer"
            className="instagram-link"
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png"
              alt="Instagram"
              className="instagram-logo"
            />
            <span>Ver perfil</span>
          </a>
        </div>

      </div>
    </section>
  );
}

export default ContactInfo;