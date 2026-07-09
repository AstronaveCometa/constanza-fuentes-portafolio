import React from 'react';
import { useContext } from 'react';
import { LanguageContext } from '../contexts/LanguageContext';

export default function Home() {
  const { language, strings } = useContext(LanguageContext);
  return (
    <main className="contenedor-inicio">
      <img 
        src="https://res.cloudinary.com/dorfpavlv/image/upload/v1783526737/Foto_completa_Constanza_Fuentes_k1t7mf.png" 
        alt="Constanza Fuentes Landaeta - Retrato" 
        className="foto-principal-inicio"
      />
      <div>
        <h1 className="nombre-inicio">Constanza Fuentes Landaeta</h1>
        <p className="subtitulo-inicio">
          {language === 'ingles' ? strings.ingles.home.titulo : strings.espanol.home.titulo}
        </p>
      </div>
    </main>
  );
}