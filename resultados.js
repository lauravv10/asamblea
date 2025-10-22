// Simular usuario actual
const currentUser = JSON.parse(localStorage.getItem("currentUser") || '{"rol":"admin"}');



// Simular asamblea activa
const asambleaActiva = {
  nombre: "Asamblea General 2025",
  preguntaActual: "¿Aprueba el presupuesto anual?",
  opciones: ["Sí", "No", "Abstención"],
  votosTotales: 100,
  votosEmitidos: Math.floor(Math.random() * 100),
};

// Si no hay asamblea activa
if (!asambleaActiva) {
  alert("No hay asamblea activa");
} else {
  document.getElementById("pregunta").textContent = asambleaActiva.preguntaActual;
}

// Variables simuladas
let votos = [30, 50, 20];
let tiempoRestante = 60; // segundos
let grafico;

// Inicializar gráfico
const ctx = document.getElementById("grafico");
grafico = new Chart(ctx, {
  type: "bar",
  data: {
    labels: asambleaActiva.opciones,
    datasets: [{
      label: "Votos por opción",
      data: votos,
      backgroundColor: ["#4caf50", "#f44336", "#ffc107"],
    }],
  },
  options: {
    responsive: true,
    scales: { y: { beginAtZero: true } }
  }
});

// Función de actualización automática
function actualizarResultados() {
  // Simulación de votos que cambian en tiempo real
  votos = votos.map(v => v + Math.floor(Math.random() * 3));
  const total = votos.reduce((a, b) => a + b, 0);
  const participacion = Math.round((total / asambleaActiva.votosTotales) * 100);

  document.getElementById("votos").textContent = total;
  document.getElementById("participacion").textContent = participacion + "%";
  document.getElementById("pesoTotal").textContent = total * 10 + " pts";

  if (participacion < 50) {
    document.getElementById("alerta").textContent = "⚠️ Participación baja. Considere extender el tiempo.";
  } else {
    document.getElementById("alerta").textContent = "";
  }

  grafico.data.datasets[0].data = votos;
  grafico.update();
}

// Contador de tiempo
function actualizarTiempo() {
  if (tiempoRestante > 0) {
    tiempoRestante--;
    document.getElementById("tiempo").textContent = tiempoRestante + " s";
  } else {
    document.getElementById("tiempo").textContent = "Cerrada";
    clearInterval(timer);
    document.getElementById("btnSiguiente").disabled = false;
  }
}

document.getElementById("btnActualizar").addEventListener("click", actualizarResultados);

document.getElementById("btnCerrar").addEventListener("click", () => {
  if (confirm("¿Cerrar votación? No podrán emitirse más votos.")) {
    alert("Votación cerrada.");
    document.getElementById("tiempo").textContent = "Cerrada";
    document.getElementById("btnSiguiente").disabled = false;
  }
});

// Actualizar automáticamente cada 3 segundos
setInterval(actualizarResultados, 3000);
const timer = setInterval(actualizarTiempo, 1000);
