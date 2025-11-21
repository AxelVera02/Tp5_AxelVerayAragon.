// Script para el formulario de inscripción (SIGN UP) con EmailJS

// ============================================
// CONFIGURACIÓN DE EMAILJS
// ============================================
// Reemplaza estos valores con los tuyos de EmailJS
const EMAILJS_CONFIG = {
    PUBLIC_KEY: '_Sx5z1s2bCEI5TAfD',           // Ej: 'user_abc123xyz'
    SERVICE_ID: 'service_gsokp2k',           // Ej: 'service_gmail'
    TEMPLATE_ID: 'template_0cukohm'          // Ej: 'template_inscripcion'
};

// Inicializar EmailJS
(function() {
    emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
})();

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('formInscripcion');
    const mensajeResultado = document.getElementById('mensaje-resultado');
    const btnEnviar = document.getElementById('btnEnviar');
    const textoBoton = document.getElementById('textoBoton');
    const spinner = document.getElementById('spinner');
    
    // Agregar validación en tiempo real a los campos
    agregarValidacionTiempoReal();
    
    // Manejar el envío del formulario
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validarFormulario()) {
            enviarFormularioEmailJS();
        }
    });
});

function agregarValidacionTiempoReal() {
    // Convertir nombre y apellido a formato capitalizado
    const nombreInput = document.getElementById('nombre');
    const apellidoInput = document.getElementById('apellido');
    
    nombreInput.addEventListener('blur', function() {
        this.value = capitalizar(this.value);
    });
    
    apellidoInput.addEventListener('blur', function() {
        this.value = capitalizar(this.value);
    });
}

function capitalizar(texto) {
    return texto.split(' ')
        .map(palabra => palabra.charAt(0).toUpperCase() + palabra.slice(1).toLowerCase())
        .join(' ');
}

function validarFormulario() {
    const nombre = document.getElementById('nombre').value.trim();
    const apellido = document.getElementById('apellido').value.trim();
    const email = document.getElementById('email').value.trim();
    const curso = document.querySelector('input[name="curso"]:checked');
    
    // Validar que todos los campos estén completos
    if (!nombre || !apellido || !email || !curso) {
        mostrarMensaje('Please, complete all fields', 'error');
        return false;
    }
    
    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        mostrarMensaje('Please, enter a valid email', 'error');
        return false;
    }
    
    return true;
}

function enviarFormularioEmailJS() {
    const btnEnviar = document.getElementById('btnEnviar');
    const textoBoton = document.getElementById('textoBoton');
    const spinner = document.getElementById('spinner');
    
    // Deshabilitar botón y mostrar spinner
    btnEnviar.disabled = true;
    textoBoton.style.display = 'none';
    spinner.style.display = 'inline';
    
    // Obtener datos del formulario
    const templateParams = {
        first_name: document.getElementById('nombre').value.trim(),
        last_name: document.getElementById('apellido').value.trim(),
        email: document.getElementById('email').value.trim(),
        course: document.querySelector('input[name="curso"]:checked').value,
        fecha_inscripcion: new Date().toLocaleString('es-ES'),
        tipo_formulario: 'Sign Up - Inscripción a Curso'
    };
    
    // Enviar email usando EmailJS
    emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        templateParams
    )
    .then(function(response) {
        console.log('SUCCESS!', response.status, response.text);
        
        // Mostrar mensaje de éxito
        const mensaje = `
            <strong>Registration Successful!</strong><br><br>
            <strong>${templateParams.first_name} ${templateParams.last_name}</strong><br>
            Email: ${templateParams.email}<br>
            Course: ${templateParams.course}<br><br>
            A confirmation email has been sent to your inbox.
        `;
        
        mostrarMensaje(mensaje, 'exito');
        
        // Limpiar formulario después de 3 segundos
        setTimeout(() => {
            if (confirm('Would you like to register another student?')) {
                document.getElementById('formInscripcion').reset();
                ocultarMensaje();
            }
        }, 3000);
        
    }, function(error) {
        console.error('FAILED...', error);
        
        // Mostrar mensaje de error
        mostrarMensaje(
            `<strong>Error sending registration</strong><br>
            Please try again. If the problem persists, contact the administrator.<br>
            <small>Error: ${error.text || 'Unknown'}</small>`,
            'error'
        );
    })
    .finally(function() {
        // Rehabilitar botón y ocultar spinner
        btnEnviar.disabled = false;
        textoBoton.style.display = 'inline';
        spinner.style.display = 'none';
    });
}

function mostrarMensaje(mensaje, tipo) {
    const mensajeResultado = document.getElementById('mensaje-resultado');
    mensajeResultado.innerHTML = mensaje;
    mensajeResultado.className = `mensaje-resultado ${tipo}`;
    mensajeResultado.style.display = 'block';
    
    // Scroll suave hacia el mensaje
    mensajeResultado.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function ocultarMensaje() {
    const mensajeResultado = document.getElementById('mensaje-resultado');
    mensajeResultado.style.display = 'none';
    mensajeResultado.className = 'mensaje-resultado';
}