document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("vehiculoForm");

  form.addEventListener("submit", (event) => {
    event.preventDefault(); // Evita recargar la página

    const vehiculo = {
      marca: document.getElementById("marca").value,
      modelo: document.getElementById("modelo").value,
      anio: document.getElementById("año").value,
      matricula: document.getElementById("matricula").value
    };

    console.log("Objeto vehículo:", vehiculo);
    alert("Vehículo registrado correctamente");
  });
});
