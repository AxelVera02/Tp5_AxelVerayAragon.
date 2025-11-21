// Script de bienvenida para la página principal

window.addEventListener('DOMContentLoaded', function() {
    mostrarMensajeBienvenida();
});

function mostrarMensajeBienvenida() {
    // Mensaje inicial de bienvenida
    alert('¡Bienvenido al Sistema de Gestión Académica!');
    
    // Solicitar nombre del usuario
    let nombre = prompt('Por favor, ingresa tu nombre:');
    
    // Validar que se haya ingresado un nombre
    while (!nombre || nombre.trim() === '') {
        nombre = prompt('El nombre es obligatorio. Por favor, ingresa tu nombre:');
    }
    
    // Solicitar apellido del usuario
    let apellido = prompt('Por favor, ingresa tu apellido:');
    
    // Validar que se haya ingresado un apellido
    while (!apellido || apellido.trim() === '') {
        apellido = prompt('El apellido es obligatorio. Por favor, ingresa tu apellido:');
    }
    
    // Mensaje de bienvenida personalizado
    const nombreCompleto = `${nombre.trim()} ${apellido.trim()}`;
    alert(`¡Bienvenido/a ${nombreCompleto}!`);
    
    // Mostrar el nombre en la página
    const mensajeUsuario = document.getElementById('mensaje-usuario');
    if (mensajeUsuario) {
        mensajeUsuario.innerHTML = `<strong>Usuario actual:</strong> ${nombreCompleto}`;
        
        // Agregar animación especial al mensaje
        mensajeUsuario.style.animation = 'pulse 2s ease-in-out';
    }
    
    // Guardar datos del usuario en variables globales (opcional)
    window.nombreUsuario = nombre.trim();
    window.apellidoUsuario = apellido.trim();
}

// Función para agregar efecto de partículas de fondo (opcional - decorativo)
function crearParticulas() {
    const container = document.querySelector('.container');
    
    for (let i = 0; i < 20; i++) {
        const particula = document.createElement('div');
        particula.className = 'particula';
        particula.style.cssText = `
            position: fixed;
            width: 5px;
            height: 5px;
            background: white;
            border-radius: 50%;
            pointer-events: none;
            opacity: 0.5;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float ${3 + Math.random() * 4}s infinite ease-in-out;
        `;
        document.body.appendChild(particula);
    }
}

// Descomentar para agregar efecto de partículas
// crearParticulas();