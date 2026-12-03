// =====================================================================
// Ejercicio 4 — Intercambio de información (ventana madre)
// =====================================================================
//
// ENUNCIADO
// Crea una página desde la que se pueda abrir una ventana hija y pasar
// información a la ventana padre.
//
// ELEMENTOS DE LA PÁGINA
// ej04.html (ventana madre):
//   #campoMadre   <input readonly>   aquí debe aparecer el dato que envía la hija
//   Botón «Abrir ventana hija»   → onclick="abrirHija()"
// ej04-hija.html (ventana hija) usa el script ej04-hija.js
//
// REQUISITOS
// - La ventana hija es la página ej04-hija.html.
// - Prueba el ejercicio con un servidor local (Live Server). Si abres el
//   fichero directamente (file://), el navegador puede bloquear opener.
// =====================================================================

// ---------------------------------------------------------------------
// ACLARACIÓN (no está en los apuntes): atributo readonly
// ---------------------------------------------------------------------
// En ej04.html el campo #campoMadre tiene el atributo HTML readonly
// (<input type="text" id="campoMadre" readonly>). Con él, el usuario no
// puede escribir en el campo, pero desde JavaScript sí se puede cambiar
// su propiedad value. Es lo que queremos: solo la ventana hija lo rellena.
//
// Referencia: MDN, «Atributo HTML: readonly»
// https://developer.mozilla.org/es/docs/Web/HTML/Attributes/readonly
// ---------------------------------------------------------------------

let hija = null;
function abrirHija() {
  // Escribe aquí tu código
  
  hija = window.open("ej04-hija.html","ventanaHija","width=300,height=500");



}
