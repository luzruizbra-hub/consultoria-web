// IMPORTANTE: Aquí deberás colocar la URL que te genere Google Apps Script
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzJe52n3E0aoFmWEeKrImnaOH_E5_Bvyngh8nEzzb8f6aDhbD0rD4U0h8scHqtCvegNyQ/exec'; 

document.getElementById('gform').addEventListener('submit', function(e) {
    e.preventDefault(); // Evita que la página se recargue

    // Si la URL aún no ha sido configurada
    if (GOOGLE_SCRIPT_URL === 'AQUI_PONDREMOS_TU_LINK_DE_APPS_SCRIPT') {
        alert("Atención: Aún no has configurado la URL de Google Apps Script. Por favor revisa las instrucciones del agente de IA.");
        return;
    }

    const form = e.target;
    const btnSubmit = document.getElementById('submit-btn');
    const btnText = btnSubmit.querySelector('span');
    const loader = document.getElementById('loader');
    const messageDiv = document.getElementById('form-message');

    // Cambiar estado del botón a "Cargando"
    btnSubmit.disabled = true;
    btnText.style.display = 'none';
    loader.style.display = 'block';
    messageDiv.style.display = 'none';

    // Recopilar los datos del formulario
    const data = new FormData(form);

    // Enviar los datos al Google Script
    fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        body: data,
    })
    .then(response => {
        // Restaurar botón
        btnSubmit.disabled = false;
        btnText.style.display = 'block';
        loader.style.display = 'none';

        if(response.ok) {
            // Mostrar mensaje de éxito
            form.reset();
            messageDiv.textContent = '¡Gracias! Tu mensaje ha sido enviado a nuestra base de datos, nos pondremos en contacto.';
            messageDiv.className = 'form-message success';
            messageDiv.style.display = 'block';
        } else {
            throw new Error('Error en la respuesta del servidor');
        }
    })
    .catch(error => {
        // Restaurar botón
        btnSubmit.disabled = false;
        btnText.style.display = 'block';
        loader.style.display = 'none';
        
        console.error('Error!', error.message);
        // Mostrar mensaje de error
        messageDiv.textContent = 'Hubo un error al enviar tu solicitud. Intenta nuevamente.';
        messageDiv.className = 'form-message error';
        messageDiv.style.display = 'block';
    });
});

// Efecto suave para el navbar al hacer scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
    } else {
        navbar.style.boxShadow = 'none';
        navbar.style.background = 'rgba(255, 255, 255, 0.7)';
    }
});
