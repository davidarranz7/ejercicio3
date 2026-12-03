// =====================================================================
// Ejercicio 5 — Calculadora
// =====================================================================
//
// ENUNCIADO
// Crea una calculadora básica, que permita realizar operaciones de suma,
// resta, multiplicación y división con dos operandos.
//
// ELEMENTOS DE LA PÁGINA
//   #operando1   <input>    primer número
//   #operacion   <select>   value: "suma", "resta", "multiplicacion",
//                           "division" o "" (sin elegir)
//   #operando2   <input>    segundo número
//   #resultado   <span>     donde se muestra el resultado o el error
//   Botón «Calcular» → onclick="calcular()"
//
// REQUISITOS
// - Como en el ejemplo, los números se escriben con coma decimal (5,35)
//   y el resultado también se muestra con coma (1,698412698).
// - Muestra como máximo 9 decimales.
// - Controla los errores: operandos no numéricos o vacíos, operación sin
//   elegir y división entre 0.
// =====================================================================

function calcular() {
  // Escribe aquí tu código

  const numero1 = Number(document.getElementById("operando1").value);
  const operacion = document.getElementById("operacion").value;
  const numero2 = Number(document.getElementById("operando2").value);
  let resultado = 0;

  if(operacion == "suma"){
    resultado = numero1 + numero2;
    document.getElementById("resultado").textContent = resultado
  }else if(operacion == "resta"){
    resultado = numero1 - numero2;
    document.getElementById("resultado").textContent = resultado
  }else if(operacion == "multiplicacion"){
    resultado = numero1 * numero2;
    document.getElementById("resultado").textContent = resultado
  }else if(operacion == "division"){
    resultado = numero1 / numero2;
    document.getElementById("resultado").textContent = resultado
  }

}
