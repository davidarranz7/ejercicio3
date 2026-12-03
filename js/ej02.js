// =====================================================================
// Ejercicio 2 — Características pantalla
// =====================================================================
//
// ENUNCIADO
// Mostrar por pantalla las características de la misma.
//
// ELEMENTOS DE LA PÁGINA
// Celdas de la tabla donde escribir cada dato:
//   #tamano        ancho x alto de la pantalla
//   #disponible    ancho x alto disponibles
//   #color         profundidad de color
//   #pixel         profundidad de píxel
//   #orientacion   orientación de la pantalla
//   #interior      área de la página (ventana del navegador, sin barras)
//   #exterior      ventana del navegador completa
//   Botón «Actualizar»   → onclick="mostrarCaracteristicas()"
//
// REQUISITOS
// - Los datos se muestran al cargar la página y cada vez que se pulsa
//   «Actualizar» (prueba a redimensionar la ventana antes de pulsarlo).
// - Formato de ejemplo: "1920 × 1080 px", "24 bits".
// =====================================================================

function mostrarCaracteristicas() {
  // Escribe aquí tu código
  const tamano = document.getElementById("tamano");  
  tamano.textContent = `${screen.width} × ${screen.height} px`;
  const disponible = document.getElementById("disponible");
  disponible.textContent = `${screen.availWidth} × ${screen.availHeight} px`;
  const color = document.getElementById("color");
  color.textContent = `${screen.colorDepth}bits`
  const pixel = document.getElementById("pixel");
  pixel.textContent = `${screen.pixelDepth}bits`;
  const orientacion = document.getElementById("orientacion");
  orientacion.textContent = `${screen.orientation.type.startsWith("landscape") ? "horizontal" : "Vertical"}`;
  const interior = document.getElementById("interior");
  interior.textContent = `${window.innerWidth}x${window.innerHeight}`
  const exterior = document.getElementById("exterior");
  exterior.textContent = `${window.outerWidth}x${window.outerHeight}`

}

// Al cargar la página: muestra los datos
