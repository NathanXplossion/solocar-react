import React, { useState } from 'react';

// Pagina de formulario de cotizacion conectada a la API de Spring Boot
function Cotizacion() {
  // Estado del formulario
  const [formulario, setFormulario] = useState({
    tipoCliente: 'Persona Natural',
    documento: '',
    nombre: '',
    email: '',
    telefono: '',
    producto: '',
    descripcion: '',
    fechaEstimada: '',
    fechaCreacion: new Date().toISOString().split('T')[0]
  });

  // Estado de mensajes de respuesta
  const [mensaje, setMensaje] = useState('');
  const [tipoMensaje, setTipoMensaje] = useState('');
  const [cargando, setCargando] = useState(false);

  // Maneja los cambios en los campos del formulario
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormulario(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Envia el formulario a la API de Spring Boot
  const handleSubmit = async (e) => {
    e.preventDefault();
    setCargando(true);
    setMensaje('');

    try {
      const respuesta = await fetch('http://localhost:8080/api/cotizaciones', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formulario)
      });

      if (respuesta.ok) {
        setTipoMensaje('exito');
        setMensaje('✅ Cotización enviada exitosamente. ' +
          'Un asesor se comunicará con usted pronto.');
        // Limpiar formulario
        setFormulario({
          tipoCliente: 'Persona Natural',
          documento: '',
          nombre: '',
          email: '',
          telefono: '',
          producto: '',
          descripcion: '',
          fechaEstimada: '',
          fechaCreacion: new Date().toISOString().split('T')[0]
        });
      } else {
        setTipoMensaje('error');
        setMensaje('❌ Error al enviar la cotización. Intente nuevamente.');
      }
    } catch (error) {
      setTipoMensaje('error');
      setMensaje('❌ No se pudo conectar con el servidor. ' +
        'Verifique su conexión.');
    } finally {
      setCargando(false);
    }
  };

  // Estilos del formulario
  const estiloLabel = {
    display: 'block',
    marginBottom: '5px',
    color: '#730d15',
    fontWeight: 'bold',
    fontSize: '14px'
  };

  const estiloInput = {
    width: '100%',
    padding: '10px',
    border: '1px solid #88898c',
    borderRadius: '4px',
    fontSize: '14px',
    marginBottom: '15px',
    outline: 'none'
  };

  return (
    <div>
      <h2 className="titulo-seccion">Solicitar Cotización</h2>
      <p style={{ color: '#88898c', marginBottom: '25px' }}>
        Complete el formulario y un asesor de SOLOCAR S.A.S. se 
        comunicará con usted a la brevedad posible.
      </p>

      {/* Mensaje de respuesta */}
      {mensaje && (
        <div className={
          tipoMensaje === 'exito' ? 'mensaje-exito' : 'mensaje-error'
        }>
          {mensaje}
        </div>
      )}

      {/* Formulario de cotizacion */}
      <div className="tarjeta">
        <form onSubmit={handleSubmit}>
          {/* Tipo de cliente */}
          <label style={estiloLabel}>Tipo de Cliente *</label>
          <select
            name="tipoCliente"
            value={formulario.tipoCliente}
            onChange={handleChange}
            style={estiloInput}
            required
          >
            <option value="Persona Natural">Persona Natural</option>
            <option value="Empresa">Empresa</option>
          </select>

          {/* Documento */}
          <label style={estiloLabel}>
            {formulario.tipoCliente === 'Empresa' ? 'NIT *' : 'Cédula *'}
          </label>
          <input
            type="text"
            name="documento"
            value={formulario.documento}
            onChange={handleChange}
            placeholder={formulario.tipoCliente === 'Empresa' ?
              'Ej: 900123456-7' : 'Ej: 1234567890'}
            style={estiloInput}
            required
          />

          {/* Nombre */}
          <label style={estiloLabel}>
            {formulario.tipoCliente === 'Empresa' ?
              'Razón Social *' : 'Nombre Completo *'}
          </label>
          <input
            type="text"
            name="nombre"
            value={formulario.nombre}
            onChange={handleChange}
            placeholder={formulario.tipoCliente === 'Empresa' ?
              'Ej: Transportes Rápidos S.A.S.' : 'Ej: William Rodriguez'}
            style={estiloInput}
            required
          />

          {/* Grid de dos columnas */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '15px'
          }}>
            <div>
              {/* Email */}
              <label style={estiloLabel}>Correo Electrónico *</label>
              <input
                type="email"
                name="email"
                value={formulario.email}
                onChange={handleChange}
                placeholder="Ej: contacto@empresa.com"
                style={estiloInput}
                required
              />
            </div>
            <div>
              {/* Telefono */}
              <label style={estiloLabel}>Teléfono *</label>
              <input
                type="tel"
                name="telefono"
                value={formulario.telefono}
                onChange={handleChange}
                placeholder="Ej: 3001234567"
                style={estiloInput}
                required
              />
            </div>
          </div>

          {/* Producto */}
          <label style={estiloLabel}>Producto de Interés *</label>
          <select
            name="producto"
            value={formulario.producto}
            onChange={handleChange}
            style={estiloInput}
            required
          >
            <option value="">Seleccione un producto</option>
            <option value="Furgon INFURPLAS">Furgón INFURPLAS</option>
            <option value="Furgon Refrigerado">Furgón Refrigerado</option>
            <option value="Camion FAW J6">Camión FAW J6</option>
            <option value="Camion FAW Ligero">Camión FAW Ligero</option>
            <option value="Repuestos FAW">Repuestos FAW</option>
            <option value="Repuestos INFURPLAS">Repuestos INFURPLAS</option>
          </select>

          {/* Descripcion */}
          <label style={estiloLabel}>Descripción de la Solicitud *</label>
          <textarea
            name="descripcion"
            value={formulario.descripcion}
            onChange={handleChange}
            placeholder="Describa detalladamente lo que necesita..."
            style={{ ...estiloInput, height: '100px', resize: 'vertical' }}
            required
          />

          {/* Fecha estimada */}
          <label style={estiloLabel}>Fecha Estimada de Entrega *</label>
          <input
            type="date"
            name="fechaEstimada"
            value={formulario.fechaEstimada}
            onChange={handleChange}
            style={estiloInput}
            required
          />

          {/* Boton enviar */}
          <button
            type="submit"
            className="boton-principal"
            style={{ width: '100%', fontSize: '16px', padding: '14px' }}
            disabled={cargando}
          >
            {cargando ? 'Enviando...' : 'Enviar Cotización'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Cotizacion;