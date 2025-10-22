const qs = (sel) => document.querySelector(sel);

const DB = {
  accesos: () => JSON.parse(localStorage.getItem("accesos") || "[]"),
  votos: () => JSON.parse(localStorage.getItem("votos") || "[]"),
  saveVotos: (data) => localStorage.setItem("votos", JSON.stringify(data))
};

const nombreAsamblea = qs("#nombreAsamblea");
const textoPregunta = qs("#textoPregunta");
const opcionesDiv = qs("#opciones");
const btnConfirmar = qs("#btnConfirmar");
const msgVoto = qs("#msgVoto");
const tiempoRestante = qs("#tiempoRestante");
const contadorPreguntas = qs("#contadorPreguntas");
const estadoVotacion = qs("#estadoVotacion");

let preguntaActual = 0;
let tiempo = 60;
let timer;
let preguntas = [
  {
    id: 1,
    texto: "¿Aprueba el informe de gestión presentado por la administración?",
    opciones: ["Sí", "No", "Abstención"]
  },
  {
    id: 2,
    texto: "¿Desea ratificar al consejo directivo actual por un nuevo periodo?",
    opciones: ["Sí", "No"]
  },
  {
    id: 3,
    texto: "¿Está de acuerdo con la propuesta de distribución de utilidades?",
    opciones: ["Sí", "No", "Abstención"]
  }
];

const accesos = DB.accesos();
const usuarioActual = accesos[accesos.length - 1];
if (!usuarioActual) {
  alert("Debe acceder al evento antes de votar.");
  window.location.href = "accesoEvento.html";
}

// Simular IP del usuario
const ipSimulada = "192.168.1." + Math.floor(Math.random() * 255);

// Inicializar votación
function cargarPregunta() {
  if (preguntaActual >= preguntas.length) {
    textoPregunta.textContent = "Ha completado todas las votaciones. ¡Gracias por participar!";
    opcionesDiv.innerHTML = "";
    btnConfirmar.style.display = "none";
    tiempoRestante.textContent = "";
    estadoVotacion.textContent = "Estado: Cerrada";
    return;
  }

  const p = preguntas[preguntaActual];
  textoPregunta.textContent = p.texto;
  contadorPreguntas.textContent = `Pregunta ${preguntaActual + 1} de ${preguntas.length}`;
  opcionesDiv.innerHTML = "";

  p.opciones.forEach(op => {
    const label = document.createElement("label");
    label.innerHTML = `<input type="radio" name="opcion" value="${op}"> ${op}`;
    opcionesDiv.appendChild(label);
  });

  btnConfirmar.disabled = true;
  msgVoto.textContent = "";
  estadoVotacion.textContent = "Estado: Activa";

  // Temporizador
  tiempo = 60;
  actualizarTiempo();
  clearInterval(timer);
  timer = setInterval(actualizarTiempo, 1000);
}

function actualizarTiempo() {
  tiempo--;
  tiempoRestante.textContent = `Tiempo restante: ${tiempo}s`;

  if (tiempo <= 0) {
    clearInterval(timer);
    tiempoRestante.textContent = "⏰ Tiempo agotado para esta pregunta.";
    estadoVotacion.textContent = "Estado: Cerrada";
    msgVoto.textContent = "⚠️ Tiempo agotado para esta pregunta.";
    btnConfirmar.disabled = true;
    preguntaActual++;
    setTimeout(cargarPregunta, 2000);
  }
}

// Habilitar botón al seleccionar una opción
opcionesDiv.addEventListener("change", () => {
  btnConfirmar.disabled = !document.querySelector('input[name="opcion"]:checked');
});

// Confirmar voto
btnConfirmar.addEventListener("click", () => {
  const seleccion = document.querySelector('input[name="opcion"]:checked');
  if (!seleccion) {
    msgVoto.textContent = "❌ Debe seleccionar una opción.";
    msgVoto.style.color = "red";
    return;
  }

  const confirmar = confirm("¿Está seguro de confirmar su voto? No podrá modificarlo.");
  if (!confirmar) return;

  const votos = DB.votos();
  const voto = {
    idParticipante: usuarioActual.documento,
    idPregunta: preguntas[preguntaActual].id,
    respuesta: seleccion.value,
    hora: new Date().toLocaleString(),
    ip: ipSimulada
  };

  votos.push(voto);
  DB.saveVotos(votos);

  clearInterval(timer);
  msgVoto.textContent = `✅ Voto registrado exitosamente. Pregunta ${preguntaActual + 1} de ${preguntas.length}.`;
  msgVoto.style.color = "green";
  btnConfirmar.disabled = true;
  estadoVotacion.textContent = "Estado: Cerrada";

  preguntaActual++;
  setTimeout(cargarPregunta, 2000);
});

// Iniciar
cargarPregunta();
// Botón Ver Resultados en Vivo
const btnResultados = document.getElementById("btnResultados");

btnResultados.addEventListener("click", () => {
  const asambleas = JSON.parse(localStorage.getItem("asambleas") || "[]");
  const activa = asambleas.find(a => a.estado === "Activa" || a.estado === "activa");

  if (!activa) {
    alert("No hay ninguna asamblea activa en este momento.");
    return;
  }

  // Guarda el código de la asamblea activa para usarlo en resultados.html
  localStorage.setItem("asambleaActivaCodigo", activa.codigo);

  // Redirige al módulo de resultados en tiempo real
  window.location.href = "resultados.html";
});
