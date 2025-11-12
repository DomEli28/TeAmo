// Espera a que todo el documento HTML esté cargado
document.addEventListener('DOMContentLoaded', (event) => {
    // Obtiene el botón y el mensaje secreto usando sus IDs
    const revealButton = document.getElementById('revealButton');
    const secretMessage = document.getElementById('secretMessage');

    // Añade un "escuchador de eventos" para el clic en el botón
    revealButton.addEventListener('click', () => {
        // Comprueba si el mensaje está oculto actualmente
        if (secretMessage.classList.contains('hidden')) {
            // Si está oculto, quita la clase 'hidden' y añade 'visible'
            secretMessage.classList.remove('hidden');
            secretMessage.classList.add('visible');
            revealButton.textContent = '¡Disfrútalo!'; // Cambia el texto del botón
        }
        // Si no está oculto, no hace nada más por ahora
    });
});
