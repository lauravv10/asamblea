const qs = (sel) => document.querySelector(sel);

const DB = {
  users: () => JSON.parse(localStorage.getItem("users") || "[]"),
  saveUsers: (users) => localStorage.setItem("users", JSON.stringify(users))
};

/* ---------- RESTABLECER CONTRASEÑA ---------- */
const formReset = qs('#form-reset');
const msgReset = qs('#msg-reset');

formReset.addEventListener('submit', e => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(formReset).entries());

  if (f.contrasena.length < 8 || !/[A-Z]/.test(f.contrasena) || !/[a-z]/.test(f.contrasena) || !/[0-9]/.test(f.contrasena)) {
    msgReset.textContent = "❌ La contraseña debe tener al menos 8 caracteres incluyendo mayúsculas, minúsculas y números";
    msgReset.style.color = "red";
    return;
  }

  if (f.contrasena !== f.confirm) {
    msgReset.textContent = "❌ Las contraseñas no coinciden";
    msgReset.style.color = "red";
    return;
  }

  const correo = localStorage.getItem("recoverUser");
  let users = DB.users();
  let user = users.find(u => u.correo === correo);

  if (!user) {
    msgReset.textContent = "❌ Error: usuario no encontrado";
    msgReset.style.color = "red";
    return;
  }

  // Guardar nueva contraseña
  user.contrasena = btoa(f.contrasena);
  DB.saveUsers(users);

  msgReset.textContent = "✅ Contraseña actualizada correctamente. Puede iniciar sesión.";
  msgReset.style.color = "green";

  // Redirigir a login
  setTimeout(() => {
    localStorage.removeItem("recoverUser");
    window.location.href = "login.html";
  }, 2000);
});
