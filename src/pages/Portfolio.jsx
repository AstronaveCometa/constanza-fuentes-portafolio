import React from 'react';
import { useContext } from 'react';
import { LanguageContext } from '../contexts/LanguageContext';


export default function Portfolio() {
  const { language, strings } = useContext(LanguageContext);

  const itemsPortafolio = [
    {
      image: "https://res.cloudinary.com/dorfpavlv/image/upload/v1783527987/Cumbia_Chilena_Registros_y_Partituras_de_Los_Vikings_5_nlaj8w.png"
    },
    {
      image: "https://res.cloudinary.com/dorfpavlv/image/upload/v1783528157/Suite_Chilena_zwwztk.jpg"
    },
    {
      image: "https://res.cloudinary.com/dorfpavlv/image/upload/v1783528556/68th_Annual_Meeting_of_the_Society_for_Ethnomusicology_2023_yypwor.jpg"
    }
  ];

  if (language === 'ingles') {
    for (let i = 0; i < itemsPortafolio.length; i++) {
      itemsPortafolio[i].titulo = strings.ingles.portfolio[`item${i + 1}`].titulo;
      itemsPortafolio[i].descripcion = strings.ingles.portfolio[`item${i + 1}`].descripcion;
    }} else {
    for (let i = 0; i < itemsPortafolio.length; i++) {
      itemsPortafolio[i].titulo = strings.espanol.portfolio[`item${i + 1}`].titulo;
      itemsPortafolio[i].descripcion = strings.espanol.portfolio[`item${i + 1}`].descripcion;
    }}

  return (
    <section className="contenedor-portafolio">
      <h2 className="titulo-portafolio">
        {language === 'ingles' ? strings.ingles.portfolio.titulo : strings.espanol.portfolio.titulo}
      </h2>

      {itemsPortafolio.map((item, index) => (
        <div className="fila-portafolio" key={index}>
          <div className="columna-izquierda-portafolio">
            <img
              src={item.image}
              alt={`Evidencia de ${item.titulo}`}
              className="imagen-evidencia-portafolio"
            />
          </div>
          <div className="columna-derecha-portafolio">
            <h3 className="item-titulo-portafolio">{item.titulo}</h3>
            <p className="item-descripcion-portafolio">{item.descripcion}</p>
          </div>
        </div>
      ))}
    </section>
  );
}