import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Inicio from './pages/Inicio';
import Catalogo from './pages/Catalogo';
import Cotizacion from './pages/Cotizacion';
import Contacto from './pages/Contacto';
import './App.css';

// Componente principal de la aplicacion SOLOCAR
function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <main className="contenido-principal">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/catalogo" element={<Catalogo />} />
            <Route path="/cotizacion" element={<Cotizacion />} />
            <Route path="/contacto" element={<Contacto />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;