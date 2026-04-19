import React, { useState } from 'react'; // Importamos useState
import { GoogleOAuthProvider } from '@react-oauth/google';
import logo from './profile.jpeg';
import './App.css';
import DownloadCenter from './descargas'; 
import Login from './login'; 

function App() {
  const clientId = "857310045724-3j2jsa4hg9eqdt5lsvnq58n8q6r4kkkk.apps.googleusercontent.com";
  
  // Este es el "interruptor". Por defecto es 'home'
  const [view, setView] = useState('home');

  return (
    <GoogleOAuthProvider clientId={clientId}>
      <div className="App">
        <header className="App-header">
          
          {/* SI LA VISTA ES 'home', MOSTRAMOS TU PERFIL */}
          {view === 'home' && (
            <>
              <img src={logo} className="App-logo" alt="logo" />
              <h1>ANÁLISIS Y DISEÑO DE SOFTWARE</h1>
              <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                Alumno(a): Zapata Villarreal Pedro Durango
              </p>

              <div className="login-container">
                <Login />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <a className="App-link" href="http://www.linkedin.com/in/pedro-durango-zapata-villarreal-709b02351" target="_blank" rel="noreferrer">
                  LINKED IN DE MI PROFILE
                </a>

                {/* Cambia el href para que apunte directamente al archivo en public */}
                <a className="App-link" href="/documentacion.html" target="_blank"> 
                  DOCUMENTACION PARCIAL 1 
                </a>

                <a className="App-link" href="/documentacion2.html" target="_blank"> 
                  DOCUMENTACION PARCIAL 2 
                </a>
              </div>



            </>
          )}

          {/* SI LA VISTA ES 'parcial1', MOSTRAMOS EL CENTRO DE DESCARGAS */}
          {view === 'parcial1' && (
            <div style={{ marginTop: '50px', width: '100%' }}>
              <h2 style={{ color: '#e94560' }}>Documentación y Descargas</h2>
              {/* Le pasamos una función a onBack para regresar al inicio */}
              <DownloadCenter onBack={() => setView('home')} />
            </div>
          )}

        </header>
      </div>
    </GoogleOAuthProvider>
  );
}

export default App;