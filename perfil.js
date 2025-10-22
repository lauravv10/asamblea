const qs = (sel) => document.querySelector(sel);

const DB = {
  users: () => JSON.parse(localStorage.getItem("users") || "[]"),
  saveUsers: (users) => localStorage.setItem("users", JSON.stringify(users)),
  current: () => JSON.parse(localStorage.getItem("currentUser") || "null"),
  saveCurrent: (user) => localStorage.setItem("currentUser", JSON.stringify(user))
};

const formPerfil = qs('#form-perfil');
const msgPerfil = qs('#msg-perfil');
const btnCancelar = qs('#cancelar');

// Cargar datos del usuario actual
const currentUser = DB.current();
if (!currentUser) {
  alert("No hay sesión activa. Redirigiendo al login...");
  window.location.href = "login.html";
}

// Rellenar formulario con datos existentes
formPerfil.primerNombre.value = currentUser.primerNombre || "";
formPerfil.segundoNombre.value = currentUser.segundoNombre || "";
formPerfil.primerApellido.value = currentUser.primerApellido || "";
formPerfil.segundoApellido.value = currentUser.segundoApellido || "";
formPerfil.tipoDocumento.value = currentUser.tipoDocumento || "";
formPerfil.documento.value = currentUser.documento || "";
formPerfil.correo.value = currentUser.correo || "";

// Guardar cambios
formPerfil.addEventListener("submit", e => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(formPerfil).entries());

  // Validar campos obligatorios
  if (!f.primerNombre || !f.primerApellido) {
    msgPerfil.textContent = "❌ Faltan campos obligatorios";
    msgPerfil.style.color = "red";
    return;
  }

  // Validar nombres y apellidos
  if (/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/.test(f.primerNombre) || /[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/.test(f.primerApellido)) {
    msgPerfil.textContent = "❌ Nombres y apellidos no deben contener números o símbolos";
    msgPerfil.style.color = "red";
    return;
  }

  // Validar nueva contraseña (si la cambia)
  if (f.contrasena || f.confirm) {
    if (f.contrasena !== f.confirm) {
      msgPerfil.textContent = "❌ Las contraseñas no coinciden";
      msgPerfil.style.color = "red";
      return;
    }
    if (f.contrasena.length < 8 || !/[A-Z]/.test(f.contrasena) || !/[a-z]/.test(f.contrasena) || !/[0-9]/.test(f.contrasena)) {
      msgPerfil.textContent = "❌ La contraseña debe tener mínimo 8 caracteres con mayúsculas, minúsculas y números";
      msgPerfil.style.color = "red";
      return;
    }
    currentUser.contrasena = btoa(f.contrasena); // Guardar en base64
  }

  // Actualizar SOLO los campos editables
  currentUser.primerNombre = f.primerNombre;
  currentUser.segundoNombre = f.segundoNombre;
  currentUser.primerApellido = f.primerApellido;
  currentUser.segundoApellido = f.segundoApellido;
  // ❌ No se modifican: tipoDocumento, documento, correo

  // Guardar en DB
  let users = DB.users();
  users = users.map(u => (u.correo === currentUser.correo ? currentUser : u));
  DB.saveUsers(users);
  DB.saveCurrent(currentUser);

  msgPerfil.textContent = "✅ Datos actualizados con éxito";
  msgPerfil.style.color = "green";
});

// Cancelar
btnCancelar.addEventListener("click", () => {
  window.location.href = "dashboard.html"; // volver al panel
});
