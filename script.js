let valorActual = 0;

const contador = document.getElementById("contador");

const btnSumar = document.getElementById("btnSumar");
const btnRestar = document.getElementById("btnRestar");

function actualizarPantalla() {
  contador.innerHTML = valorActual;
}

function incrementar() {
  valorActual = valorActual + 1;
  actualizarPantalla();
}

function decrementar() {
  valorActual = valorActual - 1;
  actualizarPantalla();
}

btnSumar.addEventListener("click", incrementar);
btnRestar.addEventListener("click", decrementar);
