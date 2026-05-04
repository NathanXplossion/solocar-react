import React from 'react';
import { Link } from 'react-router-dom';

// Componente Header reutilizable con navegacion principal
function Header() {
  return (
    <header style={{
      backgroundColor: '#730d15',
      padding: '0 20px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.3)'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: '70px'
      }}>
        {/* Logo y nombre de la empresa */}
        <div style={{ color: 'white' }}>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold' }}>
            SOLOCAR S.A.S.
          </h1>
          <p style={{ fontSize: '12px', color: '#f2f2f2' }}>
            Furgones • Camiones FAW • Repuestos
          </p>
        </div>

        {/* Menu de navegacion */}
        <nav>
          <ul style={{
            listStyle: 'none',
            display: 'flex',
            gap: '30px'
          }}>
            <li>
              <Link to="/" style={{
                color: 'white',
                textDecoration: 'none',
                fontSize: '16px',
                fontWeight: '500'
              }}>
                Inicio
              </Link>
            </li>
            <li>
              <Link to="/catalogo" style={{
                color: 'white',
                textDecoration: 'none',
                fontSize: '16px',
                fontWeight: '500'
              }}>
                Catálogo
              </Link>
            </li>
            <li>
              <Link to="/cotizacion" style={{
                color: 'white',
                textDecoration: 'none',
                fontSize: '16px',
                fontWeight: '500'
              }}>
                Cotización
              </Link>
            </li>
            <li>
              <Link to="/contacto" style={{
                color: 'white',
                textDecoration: 'none',
                fontSize: '16px',
                fontWeight: '500'
              }}>
                Contacto
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;