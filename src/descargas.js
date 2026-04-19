import React from 'react';

const DownloadCenter = ({ onBack }) => {
  const styles = {
    // Quitamos el minHeight: 100vh para que no ocupe toda la pantalla
    container: {
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '10px',
      fontFamily: 'sans-serif'
    },
    card: {
      backgroundColor: '#16213e', // Azul oscuro de la tarjeta
      borderRadius: '20px',
      padding: '25px',
      width: '100%',
      maxWidth: '450px',
      textAlign: 'center',
      boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
      border: '1px solid #e94560' // Un borde sutil para que resalte
    },
    button: (color) => ({
      backgroundColor: color,
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      padding: '12px',
      margin: '8px 0',
      width: '100%',
      fontWeight: 'bold',
      textTransform: 'uppercase',
      fontSize: '11px',
      cursor: 'pointer',
      transition: '0.3s'
    })
  };

  // Función para descargar PDFs
  const handleDownload = (fileName) => {
    const link = document.createElement('a');
    link.href = `/${fileName}`; 
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={{ color: '#e94560', fontSize: '24px', margin: '0 0 10px 0' }}>
          Centro de Descargas
        </h1>
        <p style={{ color: '#a8b2d1', fontSize: '13px', marginBottom: '20px' }}>
          Documentación técnica en PDF
        </p>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <button 
            onClick={() => handleDownload('comandos.pdf')}
            style={styles.button('#0f3460')}
          >
            Comandos Básicos de React
          </button>
          
          <button 
            onClick={() => handleDownload('ieee.pdf')}
            style={styles.button('#e94560')}>
            ISO / Estándar IEEE
          </button>
          
          <button 
            onClick={() => handleDownload('requerimientos.pdf')}
            style={styles.button('#533483')}>
            Requerimientos Funcionales
          </button>
          
          <button
            onClick={() => handleDownload('sha_256.pdf')} 
            style={styles.button('#f39c12')}>
            Algoritmo SHA-256
          </button>
          
          {/* Este botón ahora solo sirve para subir al inicio suavemente */}
          <button 
            onClick={onBack} 
            style={{...styles.button('transparent'), marginTop: '15px', border: '1px solid #a8b2d1', color: '#a8b2d1'}}
          >
            Subir al inicio
          </button>
        </div>
      </div>
    </div>
  );
};

export default DownloadCenter;