const qs = (sel) => document.querySelector(sel);

const DB = {
  asambleas: () => JSON.parse(localStorage.getItem("asambleas") || "[]"),
  inscripciones: () => JSON.parse(localStorage.getItem("inscripciones") || "[]"),
  accesos: () => JSON.parse(localStorage.getItem("accesos") || "[]"),
  saveAccesos: (data) => localStorage.setItem("accesos", JSON.stringify(data))
};

const form = qs("#form-acceso");
const msg = qs("#msg-acceso");
const infoEvento = qs("#info-evento");
const nombreAsamblea = qs("#nombreAsamblea");
const fechaAsamblea = qs("#fechaAsamblea");
const estadoAsamblea = qs("#estadoAsamblea");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(form).entries());

  const asambleas = DB.asambleas();
  const inscripciones = DB.inscripciones();
  const accesos = DB.accesos();

  const asamblea = asambleas.find(a => a.codigo === f.codigoAcceso);

  if (!asamblea) {
    msg.textContent = "❌ Código de acceso inválido.";
    msg.style.color = "red";
    return;
  }

  // Verificar si el usuario está inscrito
  const inscrito = inscripciones.find(i => i.documento === f.documento && i.codigoAcceso === f.codigoAcceso);
  if (!inscrito) {
    msg.textContent = "❌ No está inscrito en esta asamblea.";
    msg.style.color = "red";
    return;
  }

  // ✅ Aquí quitamos la validación del código de verificación
  // El sistema permitirá el acceso sin importar el código ingresado
  console.log("⚠️ Validación de código de verificación desactivada para pruebas.");

  // Verificar estado del evento
  const ahora = new Date();
  const inicio = new Date(asamblea.fechaInicio);
  const fin = new Date(asamblea.fechaCierre);

  if (ahora < inicio) {
    msg.textContent = `🕒 El evento iniciará el ${inicio.toLocaleString()}. Por favor espere.`;
    msg.style.color = "orange";
    return;
  }
  if (ahora > fin) {
    msg.textContent = "⚠️ Este evento ha finalizado.";
    msg.style.color = "gray";
    return;
  }

  // Ingreso exitoso
  msg.textContent = `✅ Bienvenido a ${asamblea.nombre}`;
  msg.style.color = "green";

  infoEvento.classList.remove("oculto");
  nombreAsamblea.textContent = asamblea.nombre;
  fechaAsamblea.textContent = `${asamblea.fechaInicio} - ${asamblea.fechaCierre}`;
  estadoAsamblea.textContent = "Activo";

  // Registrar hora de ingreso
  accesos.push({
    documento: f.documento,
    codigoAcceso: f.codigoAcceso,
    fechaIngreso: new Date().toLocaleString()
  });
  DB.saveAccesos(accesos);

  setTimeout(() => {
    window.location.href = "votacion.html";
  }, 2000);
});
