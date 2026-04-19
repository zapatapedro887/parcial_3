import React from 'react';
import { GoogleLogin } from '@react-oauth/google';

function Login() {
    const onSuccess = (credentialResponse) => {
        console.log("Login Exitoso. Token recibido:", credentialResponse.credential);
        // Aquí podrías usar el token para lo que pida el profe
        alert("¡Sesión iniciada con éxito!");
    };

    const onError = () => {
        console.log("Error al iniciar sesión");
    };

    return (
        <div style={{ textAlign: 'center' }}>
            <GoogleLogin
                onSuccess={onSuccess}
                onError={onError}
                useOneTap // Esto hace que salga la ventanita arriba a la derecha como en tu captura
                theme="filled_blue"
                shape="pill"
            />
        </div>
    );
}

export default Login;