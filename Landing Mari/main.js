// main.js - Lógica general
document.addEventListener('DOMContentLoaded', () => {
  // Poner el año actual en el footer automáticamente
  const yearSpan = document.getElementById('year');
  if(yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
  
  // Aquí puedes agregar validaciones extra si las necesitas en el futuro
  console.log("Módulo MYD v3.0 cargado correctamente 🚀");
});