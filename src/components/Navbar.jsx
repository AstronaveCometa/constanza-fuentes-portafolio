import React from 'react';
import { useContext } from 'react';
import { LanguageContext } from '../contexts/LanguageContext';

export default function Navbar({ paginaActual, setPaginaActual }) {

  const { language, setLanguage, strings } = useContext(LanguageContext);
  return (
    <nav className="barra-navegacion">
      <div className="logo-navegacion">
        <img src="/favicon.svg" alt="Logo" className='imagen-logo-navbar'/>
      </div>
      <ul className="menu-navegacion">
        <li>
          <button 
            className={`boton-navegacion ${paginaActual === 'inicio' ? 'activo' : ''}`}
            onClick={() => setPaginaActual('inicio')}
          >
            {language === 'ingles' ? strings.ingles.navbar.inicio : strings.espanol.navbar.inicio}
          </button>
        </li>
        <li>
          <button 
            className={`boton-navegacion ${paginaActual === 'acerca' ? 'activo' : ''}`}
            onClick={() => setPaginaActual('acerca')}
          >
            {language === 'ingles' ? strings.ingles.navbar.acerca : strings.espanol.navbar.acerca}
          </button>
        </li>
        <li>
          <button 
            className={`boton-navegacion ${paginaActual === 'portafolio' ? 'activo' : ''}`}
            onClick={() => setPaginaActual('portafolio')}
          >
            {language === 'ingles' ? strings.ingles.navbar.portafolio : strings.espanol.navbar.portafolio}
          </button>
        </li>
        <li>
          <button 
            className={`boton-navegacion ${paginaActual === 'contacto' ? 'activo' : ''}`}
            onClick={() => setPaginaActual('contacto')}
          >
            {language === 'ingles' ? strings.ingles.navbar.contacto : strings.espanol.navbar.contacto}
          </button>
        </li>
                <li>
          <button 
            className={`boton-navegacion`}
            onClick={() => setLanguage(language === 'ingles' ? 'espanol' : 'ingles')}
          >
            {language === 'ingles' ? strings.ingles.cambioIdioma.boton : strings.espanol.cambioIdioma.boton}
          </button>
        </li>
      </ul>
    </nav>
  );
}