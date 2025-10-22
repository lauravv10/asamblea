const qs = (sel) => document.querySelector(sel);

const DB = {
  asambleas: () => JSON.parse(localStorage.getItem("asambleas") || "[]"),
  current: () => JSON.parse(localStorage.getItem("currentUser") || "null")
};

const user = DB.current();
if (!user || user.rol !== "administrador") {
  alert("Acceso denegado. Solo los administradores pueden ver el historial.");
  window.location.href = "login.html";
}

const tabla = qs("#tabla-historial tbody");
const btnVolver = qs("#btnVolver");
const btnExportExcel = qs("#btnExportExcel");
const btnExportPDF = qs("#btnExportPDF");

const asambleas = DB.asambleas();
const cerradas = asambleas.filter(a => new Date() > new Date(a.fechaCierre));

if (cerradas.length === 0) {
  const row = document.createElement("tr");
  row.innerHTML = `<td colspan="5">No hay resultados históricos registrados</td>`;
  tabla.appendChild(row);
} else {
  cerradas.forEach(a => {
    a.votos = a.votos || {};
    let conteo = { "Sí": 0, "No": 0, "Abstención": 0 };

    Object.values(a.votos).forEach(v => {
      if (conteo[v] !== undefined) conteo[v]++;
    });

    const resultados = `Sí: ${conteo["Sí"]} | No: ${conteo["No"]} | Abstención: ${conteo["Abstención"]}`;

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${a.nombre}</td>
      <td>${a.tipo}</td>
      <td>${new Date(a.fechaInicio).toLocaleString()}</td>
      <td>${new Date(a.fechaCierre).toLocaleString()}</td>
      <td>${resultados}</td>
    `;
    tabla.appendChild(row);
  });
}

// Exportar a Excel
btnExportExcel.addEventListener("click", () => {
  const wb = XLSX.utils.table_to_book(document.getElementById("tabla-historial"), {sheet:"Historial"});
  XLSX.writeFile(wb, "Historial_Resultados.xlsx");
});

// Exportar a PDF
btnExportPDF.addEventListener("click", () => {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  doc.text("Historial de Resultados - AssemblyHub", 14, 15);
  doc.autoTable({ html: "#tabla-historial", startY: 25 });
  doc.save("Historial_Resultados.pdf");
});

// Volver
btnVolver.addEventListener("click", () => {
  window.location.href = "admin.html";
});
