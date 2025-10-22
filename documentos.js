const qs = (sel) => document.querySelector(sel);
const qsa = (sel) => document.querySelectorAll(sel);

const DB = {
  docs: () => JSON.parse(localStorage.getItem("documentos") || "[]"),
  saveDocs: (docs) => localStorage.setItem("documentos", JSON.stringify(docs)),
  current: () => JSON.parse(localStorage.getItem("currentUser") || "null")
};

// Verificar sesión (solo admin)
const currentUser = DB.current();
if (!currentUser || currentUser.rol !== "administrador") {
  alert("Acceso denegado. Solo administradores pueden validar documentos.");
  window.location.href = "login.html";
}

// Elementos
const tablaDocs = qs("#tabla-documentos");
const msgDocs = qs("#msg-docs");
const modal = qs("#modal-validacion");
const cerrarModal = qs("#cerrar-modal");
const aprobarBtn = qs("#aprobar");
const rechazarBtn = qs("#rechazar");
const obs = qs("#observaciones");

// Documento actual en revisión
let docSeleccionado = null;

// Cargar documentos
function cargarDocumentos() {
  const documentos = DB.docs();
  tablaDocs.innerHTML = "";

  if (documentos.length === 0) {
    tablaDocs.innerHTML = `<tr><td colspan="7">No hay documentos pendientes</td></tr>`;
    return;
  }

  documentos.forEach((d, i) => {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${d.nombre}</td>
      <td>${d.tipo}</td>
      <td>${d.fecha}</td>
      <td>${d.usuario}</td>
      <td><button class="btn-small btn-view" onclick="verDocumento(${i})">Ver</button></td>
      <td>${d.estado}</td>
      <td>
        <button class="btn-small btn-approve" onclick="abrirModal(${i})">Validar</button>
      </td>
    `;
    tablaDocs.appendChild(fila);
  });
}

// Mostrar modal con vista previa
function abrirModal(i) {
  const docs = DB.docs();
  docSeleccionado = docs[i];

  qs("#doc-nombre").textContent = docSeleccionado.nombre;
  qs("#doc-tipo").textContent = docSeleccionado.tipo;
  qs("#doc-usuario").textContent = docSeleccionado.usuario;
  qs("#doc-vista-previa").src = docSeleccionado.url || "";

  modal.style.display = "flex";
}

// Cerrar modal
cerrarModal.addEventListener("click", () => {
  modal.style.display = "none";
  obs.value = "";
});

// Aprobar documento
aprobarBtn.addEventListener("click", () => {
  const docs = DB.docs();
  const i = docs.findIndex(d => d.nombre === docSeleccionado.nombre);

  docs[i].estado = "Aprobado";
  docs[i].validador = currentUser.correo;
  docs[i].fechaValidacion = new Date().toLocaleString();
  docs[i].observaciones = obs.value.trim();
  DB.saveDocs(docs);

  msgDocs.textContent = "✅ Documento aprobado exitosamente.";
  msgDocs.style.color = "green";
  modal.style.display = "none";
  cargarDocumentos();
});

// Rechazar documento
rechazarBtn.addEventListener("click", () => {
  if (obs.value.trim() === "") {
    alert("Debe incluir observaciones para rechazar un documento.");
    return;
  }

  const docs = DB.docs();
  const i = docs.findIndex(d => d.nombre === docSeleccionado.nombre);

  docs[i].estado = "Rechazado";
  docs[i].validador = currentUser.correo;
  docs[i].fechaValidacion = new Date().toLocaleString();
  docs[i].observaciones = obs.value.trim();
  DB.saveDocs(docs);

  msgDocs.textContent = "⚠️ Documento rechazado. Se ha notificado al usuario.";
  msgDocs.style.color = "orange";
  modal.style.display = "none";
  cargarDocumentos();
});

// Inicializar
cargarDocumentos();

// Simular “Ver documento completo”
window.verDocumento = (i) => {
  const docs = DB.docs();
  const doc = docs[i];
  window.open(doc.url, "_blank");
};
