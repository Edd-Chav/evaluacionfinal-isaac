# 🔐 Configuración de Autenticación con Google

## Pasos para configurar Google OAuth 2.0

### 1. **Crear un proyecto en Google Cloud Console**
   - Ve a https://console.cloud.google.com/
   - Haz clic en el selector de proyectos en la parte superior
   - Haz clic en "Nuevo proyecto"
   - Dale un nombre a tu proyecto (ej: "Evaluación React")
   - Espera a que se cree

### 2. **Habilitar Google+ API**
   - En Google Cloud Console, ve a "APIs y servicios"
   - Haz clic en "Habilitar APIs y servicios"
   - Busca "Google+ API"
   - Haz clic en ella y luego en "Habilitar"

### 3. **Crear credenciales OAuth**
   - En el menú de Google Cloud Console, ve a "Credenciales"
   - Haz clic en "Crear credencial" > "ID de cliente de OAuth"
   - Si te pide que configure una pantalla de consentimiento, haz clic en "Configurar pantalla de consentimiento"
   - Selecciona "Externo"
   - Completa la información requerida:
     - Nombre de la app: "Evaluación"
     - Email de soporte: tu email
     - Luego guarda y continúa
   - De vuelta en "Crear credencial", selecciona "ID de cliente de OAuth"
   - Tipo de aplicación: **"Aplicación web"**
   - Dale un nombre a la credencial (ej: "Frontend")

### 4. **Configurar URIs autorizados**
   
   **Para desarrollo local:**
   - En "URIs autorizados de JavaScript", haz clic en "Agregar URI"
   - Añade: `http://localhost:3000`

   **Cuando publiques el proyecto:**
   - Añade tu dominio completo, ej: `https://tu-proyecto.vercel.app`
   - Asegúrate de incluir `https://` (no `http://`)

### 5. **Copiar tu Client ID**
   - Se te mostrará tu Client ID y Client Secret
   - **IMPORTANTE:** El Client ID es público y seguro compartirlo
   - El Client Secret es privado, mantenlo confidencial

### 6. **Configurar el archivo .env**
   - En la carpeta del proyecto, crea un archivo llamado `.env` (si no existe)
   - Copia tu Client ID en la siguiente variable:
   
   ```
   REACT_APP_GOOGLE_CLIENT_ID=TU_CLIENT_ID_AQUI
   ```

   - Guarda el archivo
   - **IMPORTANTE:** Este archivo está en `.gitignore`, así que no se subirá a GitHub

### 7. **Reinicia el servidor de desarrollo**
   - Si el servidor estaba corriendo, detén lo (Ctrl+C)
   - Ejecuta `npm start` nuevamente
   - Ahora deberías ver el botón de Google

## 🚀 Pruebas

Cuando ejecutes `npm start`, deberías ver:
1. Una pantalla de login con el botón "Iniciar sesión con Google"
2. Al hacer clic, se abrirá Google para autenticarte
3. Después de autenticarte, verás tu información de perfil
4. Podrás hacer clic en "Cerrar Sesión" para volver al login

## 📝 Notas Importantes

- ✅ El Client ID es público, puede estar en el código
- 🔐 Nunca compartas tu Client Secret
- 📱 Funciona en mobile también
- 🌐 Funciona en localhost y en producción (con HTTPS)

## ❓ Problemas comunes

**"Invalid Client ID"**
- Verifica que el Client ID en `.env` sea correcto
- Asegúrate de que la URL actual está en "URIs autorizados de JavaScript"

**El botón de Google no aparece**
- Revisa la consola del navegador (F12) para errores
- Asegúrate de reiniciar el servidor después de cambiar `.env`

**Error de CORS**
- Este error significa que la URL actual no está autorizada
- Ve a Google Cloud Console > Credenciales y añade la URL bajo "URIs autorizados de JavaScript"
