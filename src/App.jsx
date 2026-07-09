import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Portfolio from './pages/Portfolio';
import Contact from './pages/Contact';
import './styles.css';
import LanguageProvider from './contexts/LanguageContext';

export default function App() {
  const [paginaActual, setPaginaActual] = useState('inicio');

  const navegarA = (nuevaPagina) => {
    if (!document.startViewTransition) {
      setPaginaActual(nuevaPagina);
      return;
    }

    document.startViewTransition(() => {
      setPaginaActual(nuevaPagina);
    });
  };

  const renderizarPagina = () => {
    switch (paginaActual) {
      case 'inicio':
        return <Home />;
      case 'acerca':
        return <About />;
      case 'portafolio':
        return <Portfolio />;
      case 'contacto':
        return <Contact />;
      default:
        return <Home />;
    }
  };

  return (
    <LanguageProvider>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar paginaActual={paginaActual} setPaginaActual={navegarA} />
        {renderizarPagina()}
        <Footer />
      </div>
    </LanguageProvider>
  );
}