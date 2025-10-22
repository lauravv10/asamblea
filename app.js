const form = document.getElementById("form-register");
const msg = document.getElementById("msg");

// Regex validaciones
const nameRegex = /^[A-Za-zÁÉÍÓÚáéíóúñÑ\s]+$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());

  // Validaciones de nombres y apellidos
  if (!nameRegex.test(data.primerNombre) || !nameRegex.test(data.primerApellido)) {
    msg.textContent = "Error en los campos ingresados (nombres/apellidos inválidos)";
    msg.style.color = "red";
    return;
  }
  if (data.segundoNombre && !nameRegex.test(data.segundoNombre)) {
    msg.textContent = "El segundo nombre no puede contener números ni símbolos";
    msg.style.color = "red";
    return;
  }
  if (data.segundoApellido && !nameRegex.test(data.segundoApellido)) {
    msg.textContent = "El segundo apellido no puede contener números ni símbolos";
    msg.style.color = "red";
    return;
  }

  // Validación de contraseña
  if (!passwordRegex.test(data.contrasena)) {
    msg.textContent = "La contraseña debe tener mínimo 8 caracteres, incluir mayúsculas, minúsculas y números";
    msg.style.color = "red";
    return;
  }

  // Confirmación de contraseña
  if (data.contrasena !== data.confirm) {
    msg.textContent = "Las contraseñas no coinciden";
    msg.style.color = "red";
    return;
  }

  // Verificar si correo ya existe
  const users = JSON.parse(localStorage.getItem("assemblyhub_users") || "[]");
  if (users.find(u => u.correo === data.correo)) {
    msg.textContent = "El correo ya está registrado";
    msg.style.color = "red";
    return;
  }

  // Guardar usuario en "BD"
  users.push({
    primerNombre: data.primerNombre,
    segundoNombre: data.segundoNombre,
    primerApellido: data.primerApellido,
    segundoApellido: data.segundoApellido,
    tipoDocumento: data.tipoDocumento,
    documento: data.documento,
    correo: data.correo,
    contrasena: btoa(data.contrasena) // solo simulación, no usar en producción
  });

  localStorage.setItem("assemblyhub_users", JSON.stringify(users));

  msg.textContent = "✅ Registro exitoso. Puede iniciar sesión.";
  msg.style.color = "green";
  form.reset();
});
