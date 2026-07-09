import React from 'react';
import { useContext } from 'react';
import { LanguageContext } from '../contexts/LanguageContext';


export default function Contact() {
  const { language, strings } = useContext(LanguageContext);
  return (
    <section className="contenedor-contacto">
      <h2 className="titulo-contacto">
        {language === 'ingles' ? strings.ingles.contact.titulo : strings.espanol.contact.titulo}
      </h2>
      <p className="bajada-contacto">
        {language === 'ingles' ? strings.ingles.contact.parrafo : strings.espanol.contact.parrafo}
      </p>

      <div className="bloque-iconos-contacto">
        <a href="mailto:constanzafl@utexas.edu" className="enlace-contacto" target="_blank" rel="noreferrer">
          <img 
            src="https://cdn-icons-png.flaticon.com/512/15781/15781923.png" 
            alt="Email Icon" 
            className="icono-flaticon"
          />
          <span className="texto-enlace-contacto">Email</span>
        </a>

        <a href="tel:+56964396964" className="enlace-contacto">
          <img 
            src="https://cdn-icons-png.flaticon.com/512/724/724664.png" 
            alt="Phone Icon" 
            className="icono-flaticon"
          />
          <span className="texto-enlace-contacto">Teléfono</span>
        </a>

        <a href="https://www.linkedin.com/in/constanza-fuentes-landaeta-b35216187/" className="enlace-contacto" target="_blank" rel="noreferrer">
          <img 
            src="https://cdn-icons-png.flaticon.com/512/145/145807.png" 
            alt="LinkedIn Icon" 
            className="icono-flaticon"
          />
          <span className="texto-enlace-contacto">LinkedIn</span>
        </a>
      </div>
    </section>
  );
}