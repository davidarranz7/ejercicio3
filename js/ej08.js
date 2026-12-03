// =====================================================================
// Ejercicio 8 — Inversión de cadenas
// =====================================================================
//
// ENUNCIADO
// Pide al usuario una cadena y muestra dicha cadena invertida, cuando se
// pulsa un botón.
//
// ELEMENTOS DE LA PÁGINA
//   #cadena      <input>   cadena a invertir
//   #resultado   <p>       cadena invertida
//   Botón «Invertir» → onclick="invertir()"
//
// REQUISITOS
// - Resuélvelo con lo visto en las UD 2 y 3 (todavía no hemos visto
//   arrays).
// =====================================================================

function invertir() {
  // Escribe aquí tu código

  const candena = document.getElementById("cadena").value;
  let invertido ="";
  for (let i = candena.length-1; i >=0; i--){
      const element = candena.charAt(i);
      invertido+=element;
  }
document.getElementById("resultado").textContent = invertido
}
