const qs = (sel) => document.querySelector(sel);
const qsa = (sel) => document.querySelectorAll(sel);

const DB = {
  users: () => JSON.parse(localStorage.getItem("users") || "[]"),
  saveUsers: (users) => localStorage.setItem("users", JSON.stringify(users)),
  current: () => JSON.parse(localStorage.getItem("currentUser") || "null")
};

const tabla = qs("#tabla-usuarios tbody");
const msgRoles = qs("#msg-roles");
const btnGuardar = qs("#btnGuardar");
const btnCancelar = qs("#btnCancelar");

// Validar acceso solo administrador
const currentUser = DB.current();
if (!currentUser || currentUser.rol !== "administrador") {
  alert("Acceso denegado. Solo los administradores pueden gestionar roles.");
  window.location.href = "login.html";
}

// Cargar usuarios en la tabla
const usuarios = DB.users();
usuarios.forEach((u, index) => {
  const row = document.createElement("tr");

  row.innerHTML = `
    <td>${u.primerNombre} ${u.primerApellido}</td>
    <td>${u.correo}</td>
    <td>${u.rol}</td>
    <td>
      <select data-index="${index}">
        <option value="participante" ${u.rol === "participante" ? "selected" : ""}>Participante</option>
        <option value="administrador" ${u.rol === "administrador" ? "selected" : ""}>Administrador</option>
    
      </select>
    </td>
  `;

  tabla.appendChild(row);
});

// Guardar cambios
btnGuardar.addEventListener("click", () => {
  const selects = qsa("select[data-index]");
  selects.forEach(sel => {
    const index = sel.getAttribute("data-index");
    usuarios[index].rol = sel.value;
  });

  DB.saveUsers(usuarios);

  msgRoles.textContent = "✅ Roles actualizados correctamente";
  msgRoles.style.color = "green";
});

// Cancelar
btnCancelar.addEventListener("click", () => {
  window.location.href = "admin.html"; // regresar al panel de administrador
});
