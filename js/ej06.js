// =====================================================================
// Ejercicio 6 — Juego de cálculo
// =====================================================================
//
// ENUNCIADO
// Genera dos números aleatorios entre 0 y 99. Muéstralos por pantalla,
// solicitando al usuario que introduzca la suma de ambos. Si la suma
// introducida es correcta, muestra el tiempo que ha tardado en
// resolverlo. El tiempo debe seguir contando hasta que acierte.
//
// ELEMENTOS DE LA PÁGINA
//   #numero1     <span>    primer número
//   #numero2     <span>    segundo número
//   #respuesta   <input>   suma que introduce el usuario
//   #resultado   <p>       mensaje: "¡Resultado incorrecto!" o "Has tardado X s"
//   Botón «Comprobar» → onclick="comprobar()"
//
// REQUISITOS
// - La partida empieza al cargar la página (para jugar otra, se recarga).
// - Ojo: Number("") devuelve 0. Controla que la respuesta no esté vacía.
// =====================================================================

// Genera los números, los muestra y empieza a contar el tiempo

let numero1 = Math.floor((Math.random()*100));
let numero2 = Math.floor((Math.random()*100))
let tiempoInicio;

function iniciarJuego() {
  // Escribe aquí tu código
  document.getElementById("numero1").textContent = numero1
  document.getElementById("numero2").textContent = numero2
  tiempoInicio=Date.now();


}

function comprobar() {
  // Escribe aquí tu código
  const respuesta = document.getElementById("respuesta").value;
  if(respuesta.trim() === ""){
    document.getElementById("resultado").textContent = "Escriba porfavor";
    return;
  }
  const sumaResultado = numero1 + numero2;
  if (Number(respuesta)===sumaResultado){
    const timepoFinal = Date.now();
    const segundo = (timepoFinal- tiempoInicio)/1000;
    document.getElementById("resultado").textContent = `has tardado ${segundo.toFixed(2)}s`
  }else{
    document.getElementById("resultado").textContent = "sigue intentandolo"
  }
}

// Al cargar la página: empieza la partida
iniciarJuego();