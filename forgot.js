/* === Helpers === */
const qs = (sel) => document.querySelector(sel);

const DB = {
  users: () => JSON.parse(localStorage.getItem("users") || "[]"),
  saveUsers: (users) => localStorage.setItem("users", JSON.stringify(users))
};

/* ---------- RECUPERAR CONTRASEÑA ---------- */
const formForgot = qs('#form-forgot');
const msgForgot = qs('#msg-forgot');

formForgot.addEventListener('submit', e => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(formForgot).entries());

  const users = DB.users();
  const user = users.find(u => u.correo === f.correo);

  if (!user) {
    msgForgot.textContent = "❌ El correo no se encuentra en la plataforma";
    msgForgot.style.color = "red";
    return;
  }

  // Simular envío de correo
  msgForgot.textContent = "📧 Se ha enviado un enlace de recuperación a su correo (simulado)";
  msgForgot.style.color = "green";

  // Simulación: redirigir a pantalla para cambiar contraseña
  setTimeout(() => {
    localStorage.setItem("recoverUser", user.correo);
    window.location.href = "reset.html";
  }, 2000);
});
