import React from 'react';
import { Link } from 'react-router-dom';

// Pagina de inicio de SOLOCAR S.A.S.
function Inicio() {
  return (
    <div>
      {/* Banner principal */}
      <div style={{
        backgroundColor: '#730d15',
        color: 'white',
        padding: '60px 40px',
        borderRadius: '8px',
        textAlign: 'center',
        marginBottom: '30px'
      }}>
        <h1 style={{ fontSize: '42px', marginBottom: '15px' }}>
          Bienvenido a SOLOCAR S.A.S.
        </h1>
        <p style={{ fontSize: '20px', color: '#f2f2f2', marginBottom: '25px' }}>
          Fabricantes de furgones y carrocerías INFURPLAS
        </p>
        <p style={{ fontSize: '16px', color: '#f2f2f2', marginBottom: '30px' }}>
          Concesionario oficial de camiones FAW en Colombia
        </p>
        <Link to="/cotizacion">
          <button className="boton-principal" style={{ fontSize: '18px', padding: '15px 35px' }}>
            Solicitar Cotización
          </button>
        </Link>
      </div>

      {/* Tarjetas de servicios */}
      <h2 className="titulo-seccion">Nuestros Servicios</h2>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '20px',
        marginBottom: '30px'
      }}>
        {/* Servicio 1 */}
        <div className="tarjeta" style={{ borderTop: '4px solid #d92534' }}>
          <h3 style={{ color: '#730d15', marginBottom: '10px', fontSize: '20px' }}>
            🚛 Furgones INFURPLAS
          </h3>
          <p style={{ color: '#88898c', lineHeight: '1.6' }}>
            Fabricamos furgones y carrocerías de alta calidad bajo la marca 
            INFURPLAS. Diseños personalizados según las necesidades de su empresa.
          </p>
        </div>

        {/* Servicio 2 */}
        <div className="tarjeta" style={{ borderTop: '4px solid #d92534' }}>
          <h3 style={{ color: '#730d15', marginBottom: '10px', fontSize: '20px' }}>
            🚚 Camiones FAW
          </h3>
          <p style={{ color: '#88898c', lineHeight: '1.6' }}>
            Somos concesionario oficial de camiones FAW en Colombia. 
            Ofrecemos la mejor línea de camiones para carga pesada y ligera.
          </p>
        </div>

        {/* Servicio 3 */}
        <div className="tarjeta" style={{ borderTop: '4px solid #d92534' }}>
          <h3 style={{ color: '#730d15', marginBottom: '10px', fontSize: '20px' }}>
            🔧 Repuestos
          </h3>
          <p style={{ color: '#88898c', lineHeight: '1.6' }}>
            Contamos con un amplio inventario de repuestos originales 
            para furgones y camiones FAW. Garantía de calidad en cada pieza.
          </p>
        </div>
      </div>

      {/* Seccion por que elegirnos */}
      <h2 className="titulo-seccion">¿Por qué elegirnos?</h2>
      <div className="tarjeta">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '20px',
          textAlign: 'center'
        }}>
          <div>
            <p style={{ fontSize: '36px' }}>✅</p>
            <h4 style={{ color: '#730d15', marginBottom: '8px' }}>Calidad garantizada</h4>
            <p style={{ color: '#88898c', fontSize: '14px' }}>
              Materiales de primera calidad en todos nuestros productos
            </p>
          </div>
          <div>
            <p style={{ fontSize: '36px' }}>🏆</p>
            <h4 style={{ color: '#730d15', marginBottom: '8px' }}>Experiencia</h4>
            <p style={{ color: '#88898c', fontSize: '14px' }}>
              Años de experiencia en el sector de vehículos de carga
            </p>
          </div>
          <div>
            <p style={{ fontSize: '36px' }}>🤝</p>
            <h4 style={{ color: '#730d15', marginBottom: '8px' }}>Servicio personalizado</h4>
            <p style={{ color: '#88898c', fontSize: '14px' }}>
              Asesoría especializada para cada cliente
            </p>
          </div>
          <div>
            <p style={{ fontSize: '36px' }}>🚀</p>
            <h4 style={{ color: '#730d15', marginBottom: '8px' }}>Entrega oportuna</h4>
            <p style={{ color: '#88898c', fontSize: '14px' }}>
              Cumplimos con los tiempos de entrega acordados
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Inicio;