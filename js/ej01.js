// =====================================================================
// Ejercicio 1 — Desplazamiento en history
// =====================================================================
//
// ENUNCIADO
// Crea una pantalla con dos botones, uno para ir hacia delante del
// history, y otro para ir para atrás.
//
// ELEMENTOS DE LA PÁGINA
// Este script lo usan las tres páginas: ej01.html, ej01-pagina2.html y
// ej01-pagina3.html.
//   #numPaginas   <b>       número de entradas del historial
//   Botón «← Atrás»      → onclick="irAtras()"
//   Botón «Adelante →»   → onclick="irAdelante()"
//
// REQUISITOS
// - Al cargar la página, muestra en #numPaginas el número de entradas
//   del historial.
// - Para probarlo: ve a la página 2 y a la 3 con los enlaces y después
//   usa los botones.
// =====================================================================

function irAtras() {
  // Escribe aquí tu código
  history.back();

}

function irAdelante() {
  // Escribe aquí tu código
  history.forward();
}

// Al cargar la página: muestra el número de entradas del historialç

const numPaginas = document.getElementById("numPaginas");
numPaginas.textContent = history.length;
