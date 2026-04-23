// Mostrar mensaje en consola
console.log("Página cargada correctamente");

// Función para mostrar un saludo personalizado
function saludo() {
    let nombre = prompt("¿Cuál es tu nombre?");
    
    if (nombre) {
        alert("¡Bienvenido, " + nombre + "!");
    } else {
        alert("¡Bienvenido visitante!");
    }
}

// Cambiar el texto del título dinámicamente
function cambiarTitulo() {
    const titulo = document.querySelector("h1");
    titulo.textContent = "¡Disfruta tu visita!";
}

// Cambiar color de fondo al hacer clic
function cambiarColor() {
    const colores = ["#4facfe", "#ff6a00", "#28a745", "#6f42c1", "#e83e8c"];
    const colorAleatorio = colores[Math.floor(Math.random() * colores.length)];
    document.body.style.background = colorAleatorio;
}

// Ejecutar algo cuando cargue la página
window.onload = function() {
    console.log("Bienvenido al sitio web");
};