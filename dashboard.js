const qs = (sel) => document.querySelector(sel);

const DB = {
  current: () => JSON.parse(localStorage.getItem("currentUser") || "null"),
  clear: () => localStorage.removeItem("currentUser")
};

const user = DB.current();

if (!user) {
  alert("No hay sesión activa. Redirigiendo al login...");
  window.location.href = "login.html";
}

// Mostrar datos
qs("#user-name").textContent = `Hola, ${user.primerNombre} ${user.primerApellido}`;
qs("#user-email").textContent = user.correo;
qs("#user-rol").textContent = user.rol;

// Botón ir a perfil
qs("#btnPerfil").addEventListener("click", () => {
  window.location.href = "perfil.html";
});

// Botón cerrar sesión
qs("#btnCerrar").addEventListener("click", () => {
  DB.clear();
  alert("Sesión cerrada correctamente.");
  window.location.href = "login.html";
});
