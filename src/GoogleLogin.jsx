import React, { useState } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import './GoogleLogin.css';

function GoogleLoginComponent({ onLoginSuccess }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleLoginSuccess = (credentialResponse) => {
    setLoading(true);
    console.log('Token recibido:', credentialResponse.credential);
    
    // Decodificar el JWT para obtener información del usuario
    const token = credentialResponse.credential;
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map((c) => {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    
    const userData = JSON.parse(jsonPayload);
    setUser(userData);
    setLoading(false);
    
    // Llamar al callback para notificar al padre
    if (onLoginSuccess) {
      onLoginSuccess(userData);
    }
  };

  const handleLoginError = () => {
    console.log('Login fallido');
    setLoading(false);
  };

  if (user) {
    return (
      <div className="login-success">
        <h2>¡Bienvenido!</h2>
        <div className="user-info">
          <img src={user.picture} alt="Avatar" className="user-avatar" />
          <p><strong>Nombre:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
        </div>
        <button 
          onClick={() => setUser(null)}
          className="logout-btn"
        >
          Cerrar Sesión
        </button>
      </div>
    );
  }

  return (
    <div className="google-login-container">
      <h1>Iniciar Sesión</h1>
      <p>Usa tu cuenta de Google para acceder</p>
      <div className="google-button-wrapper">
        {loading ? (
          <p>Cargando...</p>
        ) : (
          <GoogleLogin
            onSuccess={handleLoginSuccess}
            onError={handleLoginError}
            theme="dark"
            size="large"
          />
        )}
      </div>
    </div>
  );
}

export default GoogleLoginComponent;
