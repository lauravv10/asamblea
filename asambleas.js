const qs = (sel) => document.querySelector(sel);

const DB = {
  asambleas: () => JSON.parse(localStorage.getItem("asambleas") || "[]"),
  saveAsambleas: (asm) => localStorage.setItem("asambleas", JSON.stringify(asm)),
  current: () => JSON.parse(localStorage.getItem("currentUser") || "null")
};

const formAsamblea = qs('#form-asamblea');
const msgAsamblea = qs('#msg-asamblea');
const btnCancelar = qs('#cancelar');

const currentUser = DB.current();

// Solo administradores pueden acceder
if (!currentUser || currentUser.rol !== "administrador") {
  alert("Acceso denegado. Solo administradores pueden crear asambleas.");
  window.location.href = "login.html";
}

// Guardar asamblea
formAsamblea.addEventListener("submit", e => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(formAsamblea).entries());

  if (!f.nombre || !f.fechaInicio || !f.fechaCierre) {
    msgAsamblea.textContent = "❌ Debe completar todos los campos obligatorios.";
    msgAsamblea.style.color = "red";
    return;
  }

  const inicio = new Date(f.fechaInicio);
  const cierre = new Date(f.fechaCierre);

  if (cierre <= inicio) {
    msgAsamblea.textContent = "❌ La fecha de cierre debe ser mayor a la de inicio.";
    msgAsamblea.style.color = "red";
    return;
  }

  let asambleas = DB.asambleas();

  // Validar nombre único
  if (asambleas.find(a => a.nombre.toLowerCase() === f.nombre.toLowerCase())) {
    msgAsamblea.textContent = "❌ Ya existe una asamblea con ese nombre.";
    msgAsamblea.style.color = "red";
    return;
  }

  // Generar código de acceso único
const codigo = "ASM-" + Math.floor(1000 + Math.random() * 9000);

const nuevaAsamblea = {
  id: Date.now(),
  codigo, // este código se usará en inscripción
  nombre: f.nombre,
  descripcion: f.descripcion,
  fechaInicio: f.fechaInicio,
  fechaCierre: f.fechaCierre,
  estado: "Pendiente",
  creador: currentUser.correo
};

  asambleas.push(nuevaAsamblea);
  DB.saveAsambleas(asambleas);

  msgAsamblea.textContent = "✅ Asamblea creada exitosamente.";
  msgAsamblea.style.color = "green";
  formAsamblea.reset();
});

// Cancelar
btnCancelar.addEventListener("click", () => {
  window.location.href = "dashboard.html";
});
