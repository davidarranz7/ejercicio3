// =====================================================================
// Ejercicio 7 — Códigos postales
// =====================================================================
//
// ENUNCIADO
// Pide al usuario un código postal y responde si pertenece a una
// provincia gallega o no. Para ello, ten en cuenta que los códigos
// postales son números de 5 dígitos numéricos donde los dos primeros se
// corresponden con la provincia (Pontevedra: 36, A Coruña: 15, Lugo: 27,
// Ourense: 32).
//
// ELEMENTOS DE LA PÁGINA
//   #codigo      <input>   código postal
//   #resultado   <p>       "Galicia", "No es de Galicia" o
//                          "Código postal no válido"
//   Botón «Ubicar» → onclick="ubicar()"
//
// REQUISITOS
// - Antes de ubicarlo, comprueba que tiene exactamente 5 caracteres y
//   que todos son dígitos (revisa la aclaración de abajo).
// =====================================================================

// ---------------------------------------------------------------------
// ACLARACIÓN (no está en los apuntes): comparar caracteres con < y >
// ---------------------------------------------------------------------
// Los operadores < > <= >= también funcionan con cadenas: comparan los
// caracteres según su orden en la tabla Unicode. Los dígitos "0" a "9"
// son consecutivos en esa tabla, así que para saber si un carácter
// es un dígito basta con comprobar:
//
//     caracter >= "0" && caracter <= "9"
//
// ¡Ojo! Con cadenas de más de un carácter se compara carácter a carácter,
// no como números: "10" < "9" es true, porque "1" va antes que "9".
// Por eso aquí lo usamos solo con un carácter cada vez (charAt).
//
// Alternativa usando solo lo visto en la UD3 (includes):
//     "0123456789".includes(caracter)
//
// Referencia: MDN, «Menor que (<)»
// https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Operators/Less_than
// ---------------------------------------------------------------------

function ubicar() {
  // Escribe aquí tu código
  const codigo= document.getElementById("codigo").value;
  const digitos="0123456789";
  if (codigo.length !== 5){
    document.getElementById("resultado").textContent = "Necesita tener ";
    return;
  }
    for (let i = 0; i < codigo.length; i++) {
      const caracter = codigo.charAt(i);
      if(!digitos.includes(caracter)){
        document.getElementById("resultado").textContent = "codigo no valido ";
      }
    }
    const provincia = codigo.substring(0,2);
    if (provincia === "36" || provincia === "15") {
    document.getElementById("resultado").textContent = "Galicia";
}
  }


