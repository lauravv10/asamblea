const qs = (sel) => document.querySelector(sel);

const DB = {
  asambleas: () => JSON.parse(localStorage.getItem("asambleas") || "[]"),
  inscripciones: () => JSON.parse(localStorage.getItem("inscripciones") || "[]"),
  saveInscripciones: (data) => localStorage.setItem("inscripciones", JSON.stringify(data))
};

const form = qs("#form-inscripcion");
const msg = qs("#msg-inscripcion");
const selectAsamblea = qs("#asambleaSelect");

// Cargar asambleas activas
function cargarAsambleas() {
  const asambleas = DB.asambleas();
// Mostrar solo asambleas activas o pendientes
const activas = asambleas.filter(a => a.estado === "Pendiente" || a.estado === "Activa");

activas.forEach(a => {
  const option = document.createElement("option");
  option.value = a.codigo;
  option.textContent = `${a.nombre} - Código: ${a.codigo}`;
  selectAsamblea.appendChild(option);
});

}
cargarAsambleas();

// Evento de inscripción
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(form).entries());

  if (!f.codigoAcceso || !f.primerNombre || !f.primerApellido || !f.documento || !f.correo) {
    msg.textContent = "❌ Todos los campos marcados con * son obligatorios.";
    msg.style.color = "red";
    return;
  }

  const inscripciones = DB.inscripciones();

  // Validar duplicado
  if (inscripciones.find(i => i.documento === f.documento && i.codigoAcceso === f.codigoAcceso)) {
    msg.textContent = "⚠️ Ya está inscrito en esta asamblea.";
    msg.style.color = "orange";
    return;
  }

  // Generar código de verificación simulado
  const codigoVerificacion = Math.random().toString(36).substring(2, 8).toUpperCase();

  const nuevaInscripcion = {
    ...f,
    fechaRegistro: new Date().toLocaleString(),
    codigoVerificacion
  };

  inscripciones.push(nuevaInscripcion);
  DB.saveInscripciones(inscripciones);

  // Simular envío de correo
  console.log(`📧 Código enviado a ${f.correo}: ${codigoVerificacion}`);

  msg.textContent = "✅ Inscripción exitosa. Recibirá su código de verificación por correo.";
  msg.style.color = "green";
  form.reset();
});
