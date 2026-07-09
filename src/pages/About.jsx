import React from 'react';
import { useContext } from 'react';
import { LanguageContext } from '../contexts/LanguageContext';

export default function About() {
  const { language, strings } = useContext(LanguageContext);

  return (
    <section className="contenedor-acerca-de-mi">
      <div className="columna-foto-acerca-de-mi">
        <img 
          src="https://res.cloudinary.com/dorfpavlv/image/upload/v1783529727/Foto_vertical_iojn5x.png" 
          alt="Constanza Fuentes - Primer plano" 
          className="foto-frontal-acerca-de-mi"
        />
      </div>
      <div className="columna-texto-acerca-de-mi">
        <h2 className="titulo-acerca-de-mi">
          {language === 'ingles' ? strings.ingles.about.biografia : strings.espanol.about.biografia}
        </h2>
        <p className="texto-acerca-de-mi">
          {language === 'ingles' ? strings.ingles.about.parrafo1 : strings.espanol.about.parrafo1}
        </p>
        <p className="texto-acerca-de-mi">
          {language === 'ingles' ? strings.ingles.about.parrafo2 : strings.espanol.about.parrafo2}
        </p>
      </div>
    </section>
  );
}