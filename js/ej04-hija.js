// =====================================================================
// Ejercicio 4 — Intercambio de información (ventana hija)
// =====================================================================
//
// ENUNCIADO
// Crea una página desde la que se pueda abrir una ventana hija y pasar
// información a la ventana padre.
//
// ELEMENTOS DE LA PÁGINA
// ej04-hija.html:
//   #campoHija   <input>   dato que se envía a la madre
//   #mensaje     <p>       para informar al usuario
//   Botón «Enviar a la madre» → onclick="enviarAMadre()"
//
// REQUISITOS
// - Al pulsar el botón, el texto de #campoHija aparece en el campo
//   #campoMadre de la ventana madre.
// - Si esta ventana no se abrió desde la madre, muestra un mensaje.
// =====================================================================

function enviarAMadre() {
  // Escribe aquí tu código
  const campoHija = document.getElementById("campoHija");
  const dato = campoHija.value;

  if(opener){
    opener.document.getElementById("campoMadre").value =
    document.getElementById("campoHija").value;
  }

}
