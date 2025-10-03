// Obtener elementos
const modal = document.getElementById("miModal");
const btn = document.getElementById("abrirModal");
const span = document.getElementById("cerrarModal");

// Abrir modal
btn.onclick = () => {
  modal.style.display = "flex";
};

// Cerrar modal al hacer clic en "X"
span.onclick = () => {
  modal.style.display = "none";
};

// Cerrar modal al hacer clic fuera
window.onclick = (event) => {
  if (event.target == modal) {
    modal.style.display = "none";
  }
};
