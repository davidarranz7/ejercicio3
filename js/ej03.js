// =====================================================================
// Ejercicio 3 — Apertura de ventanas
// =====================================================================
//
// ENUNCIADO
// Crea una página con dos botones:
//   - Abrir Nueva Ventana: abre una ventana con el buscador de Google.
//   - Cerrar Nueva Ventana: cierra la ventana abierta.
//
// ELEMENTOS DE LA PÁGINA
//   #mensaje   <p>   para informar al usuario de lo ocurrido
//   Botón «Abrir Nueva Ventana»   → onclick="abrirVentana()"
//   Botón «Cerrar Nueva Ventana»  → onclick="cerrarVentana()"
//
// REQUISITOS
// - La ventana se abre como ventana emergente (indica ancho y alto).
// - Si se pulsa «Cerrar» y no hay ninguna ventana abierta (o ya se
//   cerró), muestra un mensaje en lugar de dar error.
// - Ten en cuenta que el navegador puede bloquear la ventana emergente.
// =====================================================================

const URL_GOOGLE = "https://www.google.com";
let ventana = null;

function abrirVentana() {
  // Escribe aquí tu código
 ventana = window.open(URL_GOOGLE,"VentanaNueva","width=300,height=500");
 const mensaje = document.getElementById("mensaje");

 if(ventana === null) {
  mensaje.textContent = "El navegador bloquea la ventana";
 }else {
  mensaje.textContent = "ventana abierta correctamente";
 }

}

function cerrarVentana() {
  // Escribe aquí tu código
  if(ventana){
    ventana.close();
    mensaje.textContent = "Ventana cerrada correctamente"
  }

}
