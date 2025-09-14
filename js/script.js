document.addEventListener("DOMContentLoaded", () => {
    const btnIniciar = document.getElementById("btnIniciar");
    const inicio = document.getElementById("inicio");
    const contenido = document.getElementById("contenido");
    const musica = document.getElementById("musica");

    btnIniciar.addEventListener("click", () => {
        // Ocultar pantalla de inicio
        inicio.style.display = "none";
        // Mostrar animación
        contenido.style.display = "block";
        // Reproducir música
        musica.play();
    });
});
