import React from 'react';

// Pagina de contacto de SOLOCAR S.A.S.
function Contacto() {
  return (
    <div>
      <h2 className="titulo-seccion">Contáctenos</h2>
      <p style={{ color: '#88898c', marginBottom: '25px', fontSize: '16px' }}>
        Estamos disponibles para atender todas sus consultas y solicitudes.
        No dude en comunicarse con nosotros.
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '20px',
        marginBottom: '30px'
      }}>
        {/* Telefono */}
        <div className="tarjeta" style={{ borderTop: '4px solid #d92534', textAlign: 'center' }}>
          <p style={{ fontSize: '48px', marginBottom: '10px' }}>📞</p>
          <h3 style={{ color: '#730d15', marginBottom: '10px' }}>Teléfono</h3>
          <p style={{ color: '#88898c', fontSize: '16px' }}>601 234 5678</p>
          <p style={{ color: '#88898c', fontSize: '16px' }}>310 987 6543</p>
          <p style={{ color: '#88898c', fontSize: '13px', marginTop: '8px' }}>
            Lunes a Viernes: 8am - 6pm
          </p>
        </div>

        {/* Email */}
        <div className="tarjeta" style={{ borderTop: '4px solid #d92534', textAlign: 'center' }}>
          <p style={{ fontSize: '48px', marginBottom: '10px' }}>📧</p>
          <h3 style={{ color: '#730d15', marginBottom: '10px' }}>Correo Electrónico</h3>
          <p style={{ color: '#88898c', fontSize: '16px' }}>info@solocar.com</p>
          <p style={{ color: '#88898c', fontSize: '16px' }}>ventas@solocar.com</p>
          <p style={{ color: '#88898c', fontSize: '13px', marginTop: '8px' }}>
            Respuesta en menos de 24 horas
          </p>
        </div>

        {/* Ubicacion */}
        <div className="tarjeta" style={{ borderTop: '4px solid #d92534', textAlign: 'center' }}>
          <p style={{ fontSize: '48px', marginBottom: '10px' }}>📍</p>
          <h3 style={{ color: '#730d15', marginBottom: '10px' }}>Ubicación</h3>
          <p style={{ color: '#88898c', fontSize: '16px' }}>Colombia</p>
          <p style={{ color: '#88898c', fontSize: '13px', marginTop: '8px' }}>
            Visítenos en nuestras instalaciones
          </p>
        </div>
      </div>

      {/* Horario de atencion */}
      <h2 className="titulo-seccion">Horario de Atención</h2>
      <div className="tarjeta">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '15px'
        }}>
          <div style={{
            padding: '15px',
            backgroundColor: '#f2f2f2',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <h4 style={{ color: '#730d15', marginBottom: '8px' }}>
              Lunes - Viernes
            </h4>
            <p style={{ color: '#88898c', fontSize: '18px', fontWeight: 'bold' }}>
              8:00am - 6:00pm
            </p>
          </div>
          <div style={{
            padding: '15px',
            backgroundColor: '#f2f2f2',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <h4 style={{ color: '#730d15', marginBottom: '8px' }}>
              Sábados
            </h4>
            <p style={{ color: '#88898c', fontSize: '18px', fontWeight: 'bold' }}>
              8:00am - 1:00pm
            </p>
          </div>
          <div style={{
            padding: '15px',
            backgroundColor: '#f2f2f2',
            borderRadius: '8px',
            textAlign: 'center'
          }}>
            <h4 style={{ color: '#730d15', marginBottom: '8px' }}>
              Domingos y Festivos
            </h4>
            <p style={{ color: '#88898c', fontSize: '18px', fontWeight: 'bold' }}>
              Cerrado
            </p>
          </div>
        </div>
      </div>

      {/* Redes sociales */}
      <h2 className="titulo-seccion" style={{ marginTop: '30px' }}>
        Síguenos en Redes Sociales
      </h2>
      <div className="tarjeta" style={{ textAlign: 'center' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '30px',
          flexWrap: 'wrap'
        }}>
          <div>
            <p style={{ fontSize: '36px' }}>📘</p>
            <p style={{ color: '#88898c', fontSize: '14px' }}>Facebook</p>
            <p style={{ color: '#730d15', fontSize: '14px' }}>@SolocarSAS</p>
          </div>
          <div>
            <p style={{ fontSize: '36px' }}>📸</p>
            <p style={{ color: '#88898c', fontSize: '14px' }}>Instagram</p>
            <p style={{ color: '#730d15', fontSize: '14px' }}>@solocar_sas</p>
          </div>
          <div>
            <p style={{ fontSize: '36px' }}>💼</p>
            <p style={{ color: '#88898c', fontSize: '14px' }}>LinkedIn</p>
            <p style={{ color: '#730d15', fontSize: '14px' }}>SOLOCAR S.A.S.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contacto;