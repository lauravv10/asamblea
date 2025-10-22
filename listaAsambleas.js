const qs = (sel) => document.querySelector(sel);

const DB = {
  asambleas: () => JSON.parse(localStorage.getItem("asambleas") || "[]"),
  saveAsambleas: (data) => localStorage.setItem("asambleas", JSON.stringify(data)),
  current: () => JSON.parse(localStorage.getItem("currentUser") || "null")
};

const tabla = qs("#tabla-asambleas tbody");
const msg = qs("#msg-asambleas");
const btnVolver = qs("#btnVolver");

const user = DB.current();
if (!user) {
  alert("Debe iniciar sesión para ver las asambleas.");
  window.location.href = "login.html";
}

// Cargar asambleas
let asambleas = DB.asambleas();

if (asambleas.length === 0) {
  const row = document.createElement("tr");
  row.innerHTML = `<td colspan="7">No hay asambleas ni votaciones registradas</td>`;
  tabla.appendChild(row);
} else {
  asambleas.forEach((a, index) => {
    const estado = new Date() < new Date(a.fechaInicio)
      ? "Pendiente"
      : (new Date() >= new Date(a.fechaInicio) && new Date() <= new Date(a.fechaCierre))
        ? "Activa"
        : "Cerrada";

    // Verificar inscripción
    const inscritos = a.inscritos || [];
    const yaInscrito = inscritos.includes(user.correo);

    // Acción según rol y estado
    let accion = "-";
    if (user.rol === "participante") {
      if (!yaInscrito && (estado === "Pendiente" || estado === "Activa")) {
        accion = `<button class="btn-inscribirse" data-index="${index}">Inscribirse</button>`;
      } else if (yaInscrito && estado === "Activa") {
        accion = `<button class="btn-votar" data-index="${index}">Votar ahora</button>`;
      } else if (yaInscrito) {
        accion = "Inscrito";
      }
    }

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${a.nombre}</td>
      <td>${a.descripcion || "-"}</td>
      <td>${new Date(a.fechaInicio).toLocaleString()}</td>
      <td>${new Date(a.fechaCierre).toLocaleString()}</td>
      <td>${a.tipo}</td>
      <td>${estado}</td>
      <td>${accion}</td>
    `;
    tabla.appendChild(row);
  });
}

// Acción: Inscribirse
tabla.addEventListener("click", (e) => {
  if (e.target.classList.contains("btn-inscribirse")) {
    const index = e.target.getAttribute("data-index");
    asambleas[index].inscritos = asambleas[index].inscritos || [];
    asambleas[index].inscritos.push(user.correo);
    DB.saveAsambleas(asambleas);

    msg.textContent = "✅ Te has inscrito correctamente en la asamblea.";
    msg.style.color = "green";
    setTimeout(() => location.reload(), 1000);
  }

  // Acción: Votar
  if (e.target.classList.contains("btn-votar")) {
    const index = e.target.getAttribute("data-index");
    localStorage.setItem("asambleaActiva", index); // guardamos la asamblea en sesión
    window.location.href = "votacion.html";
  }
});

// Volver según rol
btnVolver.addEventListener("click", () => {
  if (user.rol === "administrador") {
    window.location.href = "admin.html";
  } else {
    window.location.href = "dashboard.html";
  }
});
