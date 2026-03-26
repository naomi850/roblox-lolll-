// Función para el botón YES
function mostrarAviso() {
    alert("Yey! Pasáme tu user entonces 😜🗣");
}

// Función para el botón NO (para que escape)
const noBtn = document.getElementById('noBtn');

noBtn.addEventListener('mouseover', () => {
    // Calculamos una posición aleatoria dentro de la ventana
    const x = Math.random() * (window.innerWidth - noBtn.clientWidth);
    const y = Math.random() * (window.innerHeight - noBtn.clientHeight);
    
    // Aplicamos la posición al botón
    noBtn.style.position = 'absolute';
    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';
});