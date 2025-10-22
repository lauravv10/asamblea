/* === Helpers === */
const qs = (sel) => document.querySelector(sel);

const DB = {
  users: () => JSON.parse(localStorage.getItem("users") || "[]"),
};

/* ---------- LOGIN ---------- */
const formLogin = qs('#form-login');
const msgLogin = qs('#msg-login');

formLogin.addEventListener('submit', e => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(formLogin).entries());

  // Validar correo y contraseña
  const users = DB.users();
  const user = users.find(u => u.correo === f.correo);

  if (!user) {
    msgLogin.textContent = "El correo no está registrado";
    msgLogin.style.color = "red";
    return;
  }

  if (atob(user.contrasena) !== f.contrasena) {
    msgLogin.textContent = "Contraseña incorrecta";
    msgLogin.style.color = "red";
    return;
  }

  // Inicio de sesión correcto
  msgLogin.style.color = "green";
  msgLogin.textContent = "✅ Inicio de sesión exitoso. Redirigiendo...";

  // Guardar sesión (simulada)
  localStorage.setItem("currentUser", JSON.stringify(user));

  // Redirigir según rol
  setTimeout(() => {
    if (user.rol === "administrador") {
      window.location.href = "admin.html";
    } else {
      window.location.href = "participante.html";
    }
  }, 2000);
});
 
