const qs = (sel) => document.querySelector(sel);

const DB = {
  docs: () => JSON.parse(localStorage.getItem("documentos") || "[]"),
  saveDocs: (docs) => localStorage.setItem("documentos", JSON.stringify(docs)),
  current: () => JSON.parse(localStorage.getItem("currentUser") || "null")
};

const currentUser = DB.current();
if (!currentUser) {
  alert("Debe iniciar sesión para cargar documentos.");
  window.location.href = "login.html";
}

const form = qs("#form-documento");
const msg = qs("#msg-doc");
const tabla = qs("#tabla-mis-docs");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nombre = form.nombre.value.trim();
  const tipo = form.tipo.value;
  const archivo = qs("#archivo").files[0];

  if (!nombre || !tipo || !archivo) {
    msg.textContent = "❌ Complete todos los campos obligatorios.";
    msg.style.color = "red";
    return;
  }

  // Convertir archivo a base64 para simular subida
  const reader = new FileReader();
  reader.onload = () => {
    const base64 = reader.result;
    const documentos = DB.docs();

    const nuevoDoc = {
      nombre,
      tipo,
      fecha: new Date().toLocaleString(),
      usuario: currentUser.correo,
      estado: "Pendiente",
      observaciones: "",
      url: base64
    };

    documentos.push(nuevoDoc);
    DB.saveDocs(documentos);

    msg.textContent = "✅ Documento cargado exitosamente. Pendiente de validación.";
    msg.style.color = "green";
    form.reset();
    cargarMisDocs();
  };

  reader.readAsDataURL(archivo);
});

function cargarMisDocs() {
  const documentos = DB.docs().filter(d => d.usuario === currentUser.correo);
  tabla.innerHTML = "";

  if (documentos.length === 0) {
    tabla.innerHTML = `<tr><td colspan="5">No ha cargado documentos</td></tr>`;
    return;
  }

  documentos.forEach(d => {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${d.nombre}</td>
      <td>${d.tipo}</td>
      <td>${d.fecha}</td>
      <td>${d.estado}</td>
      <td>${d.observaciones || "-"}</td>
    `;
    tabla.appendChild(fila);
  });
}

cargarMisDocs();
