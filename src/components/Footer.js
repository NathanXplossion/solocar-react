import React from 'react';

// Componente Footer reutilizable con informacion de la empresa
function Footer() {
  return (
    <footer style={{
      backgroundColor: '#0d0d0d',
      color: '#f2f2f2',
      padding: '30px 20px',
      marginTop: 'auto'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        {/* Informacion de la empresa */}
        <div>
          <h3 style={{
            color: '#d92534',
            marginBottom: '10px',
            fontSize: '18px'
          }}>
            SOLOCAR S.A.S.
          </h3>
          <p style={{ fontSize: '14px', color: '#88898c' }}>
            Fabricantes de furgones y carrocerías
          </p>
          <p style={{ fontSize: '14px', color: '#88898c' }}>
            Marca INFURPLAS
          </p>
          <p style={{ fontSize: '14px', color: '#88898c' }}>
            Concesionario oficial FAW
          </p>
        </div>

        {/* Productos */}
        <div>
          <h3 style={{
            color: '#d92534',
            marginBottom: '10px',
            fontSize: '18px'
          }}>
            Productos
          </h3>
          <ul style={{
            listStyle: 'none',
            fontSize: '14px',
            color: '#88898c'
          }}>
            <li>Furgones INFURPLAS</li>
            <li>Camiones FAW</li>
            <li>Carrocerías</li>
            <li>Repuestos</li>
          </ul>
        </div>

        {/* Contacto */}
        <div>
          <h3 style={{
            color: '#d92534',
            marginBottom: '10px',
            fontSize: '18px'
          }}>
            Contacto
          </h3>
          <p style={{ fontSize: '14px', color: '#88898c' }}>
            Email: info@solocar.com
          </p>
          <p style={{ fontSize: '14px', color: '#88898c' }}>
            Tel: 601 234 5678
          </p>
          <p style={{ fontSize: '14px', color: '#88898c' }}>
            Colombia
          </p>
        </div>
      </div>

      {/* Linea de copyright */}
      <div style={{
        borderTop: '1px solid #88898c',
        marginTop: '20px',
        paddingTop: '15px',
        textAlign: 'center',
        fontSize: '13px',
        color: '#88898c'
      }}>
        © 2026 SOLOCAR S.A.S. Todos los derechos reservados.
      </div>
    </footer>
  );
}

export default Footer;