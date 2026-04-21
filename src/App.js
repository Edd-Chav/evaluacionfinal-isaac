import React, { useState } from 'react';
import './App.css';
import Metodologias from './Metodologias';
import { GoogleLogin } from '@react-oauth/google';

// 👇 1. IMPORTAS TU IMAGEN AQUÍ (Pon el nombre real de tu archivo)
import miFotoLocal from './yo.jpeg';

function App() {
    const [showMetodologias] = useState(false);

    const handleLoginSuccess = (credentialResponse) => {
      console.log('Token recibido:', credentialResponse.credential);
      
      // Decodificar el JWT para obtener información del usuario
      const token = credentialResponse.credential;
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(atob(base64).split('').map((c) => {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(''));
      
      const userData = JSON.parse(jsonPayload);
      console.log('Usuario autenticado:', userData);
    };

    const handleLoginError = () => {
      console.log('Login fallido');
    };

    return (
      <div className="main-container">
        <div className="content-box">
          <img src={miFotoLocal} alt="Avatar" className="avatar-img" />

          {/* Los textos del screenshot */}
          <h1 className="title">Evaluación parcial 1</h1>
          
          {/* Nota: Puse "Feranda" tal cual la imagen, pero si es "Fernanda" solo corrígelo aquí jiji */}
          <h2 className="subtitle">Alumno(a): Eduardo Chavez Guerrero</h2>

          {/* Los links */}
          <div className="links-container">
            <a 
              href="https://www.linkedin.com/in/eduardo-chavez-guerrero-0abb373a4/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="link-text"
            >
              LINKED IN DE MI PROFILE
            </a>
            <a 
              href={process.env.PUBLIC_URL + '/documentacion.html'}
              className="link-text"
            >
              DOCUMENTACION PARCIAL 1
            </a>
            <a 
              href={process.env.PUBLIC_URL + '/documentacion2.html'}
              className="link-text"
            >
              DOCUMENTACION PARCIAL 2
            </a>
          </div>
          
          {/* Botón de Google Login integrado en la página */}
          <div className="google-login-button">
            <GoogleLogin
              onSuccess={handleLoginSuccess}
              onError={handleLoginError}
            />
          </div>

          {showMetodologias && <Metodologias />}
        </div>
      </div>
    );
}
export default App;