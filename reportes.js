const qs = (sel) => document.querySelector(sel);

const DB = {
  asambleas: () => JSON.parse(localStorage.getItem("asambleas") || "[]"),
  current: () => JSON.parse(localStorage.getItem("currentUser") || "null")
};

const user = DB.current();
if (!user || user.rol !== "administrador") {
  alert("Acceso denegado. Solo los administradores pueden ver reportes.");
  window.location.href = "login.html";
}

const asambleas = DB.asambleas();
const cerradas = asambleas.filter(a => new Date() > new Date(a.fechaCierre));

if (cerradas.length === 0) {
  alert("No hay votaciones cerradas para mostrar reportes.");
  window.location.href = "admin.html";
}

// Preparar datos
let labels = [];
let siData = [];
let noData = [];
let abstData = [];

cerradas.forEach(a => {
  a.votos = a.votos || {};
  let conteo = { "Sí": 0, "No": 0, "Abstención": 0 };

  Object.values(a.votos).forEach(v => {
    if (conteo[v] !== undefined) conteo[v]++;
  });

  labels.push(a.nombre);
  siData.push(conteo["Sí"]);
  noData.push(conteo["No"]);
  abstData.push(conteo["Abstención"]);
});

// Graficar en barras comparativas
const ctx = document.getElementById("graficaReportes").getContext("2d");
const chart = new Chart(ctx, {
  type: "bar",
  data: {
    labels: labels,
    datasets: [
      {
        label: "Sí",
        data: siData,
        backgroundColor: "#28a745"
      },
      {
        label: "No",
        data: noData,
        backgroundColor: "#dc3545"
      },
      {
        label: "Abstención",
        data: abstData,
        backgroundColor: "#ffc107"
      }
    ]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { position: "bottom" }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { stepSize: 1 }
      }
    }
  }
});

// Exportar a PNG
qs("#btnExportPNG").addEventListener("click", () => {
  const link = document.createElement("a");
  link.href = chart.toBase64Image("image/png", 1.0);
  link.download = "Reporte_Votaciones.png";
  link.click();
});

// Volver
qs("#btnVolver").addEventListener("click", () => {
  window.location.href = "admin.html";
});
