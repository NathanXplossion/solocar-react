import React from 'react';
import { Link } from 'react-router-dom';

// Pagina de catalogo de productos SOLOCAR S.A.S.
function Catalogo() {
  // Lista de productos disponibles
  const productos = [
    {
      id: 1,
      categoria: 'Furgones INFURPLAS',
      nombre: 'Furgón Estándar 3 Toneladas',
      descripcion: 'Furgón de carga estándar con capacidad de 3 toneladas. ' +
        'Ideal para transporte de mercancía general. Estructura en acero ' +
        'galvanizado y piso antideslizante.',
      caracteristicas: ['Capacidad: 3 toneladas', 'Material: Acero galvanizado',
        'Piso antideslizante', 'Puerta trasera abatible'],
      emoji: '🚛'
    },
    {
      id: 2,
      categoria: 'Furgones INFURPLAS',
      nombre: 'Furgón Refrigerado',
      descripcion: 'Furgón con sistema de refrigeración integrado para ' +
        'transporte de productos perecederos. Temperatura controlada ' +
        'entre -18°C y +10°C.',
      caracteristicas: ['Temperatura: -18°C a +10°C', 'Aislamiento térmico',
        'Sistema de refrigeración', 'Certificado sanitario'],
      emoji: '❄️'
    },
    {
      id: 3,
      categoria: 'Camiones FAW',
      nombre: 'Camión FAW J6 Carga Pesada',
      descripcion: 'Camión de carga pesada FAW J6 con motor de alta potencia. ' +
        'Perfecto para largas distancias y carga pesada. Cabina confortable ' +
        'con tecnología de punta.',
      caracteristicas: ['Motor: 420 HP', 'Capacidad: 30 toneladas',
        'Tracción 6x4', 'Caja de 12 velocidades'],
      emoji: '🚚'
    },
    {
      id: 4,
      categoria: 'Camiones FAW',
      nombre: 'Camión FAW Ligero',
      descripcion: 'Camión ligero FAW ideal para distribución urbana. ' +
        'Económico en combustible y fácil de maniobrar en ciudad. ' +
        'Disponible en diferentes configuraciones de carrocería.',
      caracteristicas: ['Motor: 150 HP', 'Capacidad: 5 toneladas',
        'Tracción 4x2', 'Bajo consumo de combustible'],
      emoji: '🚐'
    },
    {
      id: 5,
      categoria: 'Repuestos',
      nombre: 'Repuestos FAW Originales',
      descripcion: 'Amplio inventario de repuestos originales FAW. ' +
        'Garantizamos la autenticidad y calidad de cada pieza. ' +
        'Disponibilidad inmediata de los repuestos más solicitados.',
      caracteristicas: ['Repuestos originales', 'Garantía de calidad',
        'Disponibilidad inmediata', 'Asesoría técnica'],
      emoji: '🔧'
    },
    {
      id: 6,
      categoria: 'Repuestos',
      nombre: 'Repuestos INFURPLAS',
      descripcion: 'Repuestos y accesorios para furgones INFURPLAS. ' +
        'Mantenemos stock permanente de las piezas más importantes ' +
        'para garantizar la continuidad operativa de su flota.',
      caracteristicas: ['Piezas originales', 'Stock permanente',
        'Instalación disponible', 'Garantía extendida'],
      emoji: '⚙️'
    }
  ];

  return (
    <div>
      <h2 className="titulo-seccion">Catálogo de Productos</h2>
      <p style={{ color: '#88898c', marginBottom: '25px', fontSize: '16px' }}>
        Conoce nuestra línea completa de productos y servicios. 
        Para solicitar una cotización personalizada haz clic en el botón 
        correspondiente.
      </p>

      {/* Grid de productos */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '20px'
      }}>
        {productos.map(producto => (
          <div key={producto.id} className="tarjeta" style={{
            borderTop: '4px solid #d92534'
          }}>
            {/* Encabezado del producto */}
            <div style={{ marginBottom: '12px' }}>
              <span style={{ fontSize: '32px' }}>{producto.emoji}</span>
              <span style={{
                backgroundColor: '#730d15',
                color: 'white',
                padding: '3px 10px',
                borderRadius: '12px',
                fontSize: '12px',
                marginLeft: '10px'
              }}>
                {producto.categoria}
              </span>
            </div>

            {/* Nombre y descripcion */}
            <h3 style={{
              color: '#730d15',
              marginBottom: '10px',
              fontSize: '18px'
            }}>
              {producto.nombre}
            </h3>
            <p style={{
              color: '#88898c',
              fontSize: '14px',
              lineHeight: '1.6',
              marginBottom: '15px'
            }}>
              {producto.descripcion}
            </p>

            {/* Caracteristicas */}
            <ul style={{
              listStyle: 'none',
              marginBottom: '20px'
            }}>
              {producto.caracteristicas.map((car, index) => (
                <li key={index} style={{
                  color: '#0d0d0d',
                  fontSize: '13px',
                  padding: '3px 0',
                  borderBottom: '1px solid #f2f2f2'
                }}>
                  ✓ {car}
                </li>
              ))}
            </ul>

            {/* Boton de cotizacion */}
            <Link to="/cotizacion">
              <button className="boton-principal" style={{ width: '100%' }}>
                Solicitar Cotización
              </button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Catalogo;