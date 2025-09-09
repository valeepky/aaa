document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.getElementById("formulario");
  const mensajeExito = document.getElementById("mensaje-exito");

  formulario.addEventListener("submit", (e) => {
    e.preventDefault(); // Prevenir envío real

    // Obtener valores
    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    // Validar campos simples
    if (nombre === "" || email === "" || mensaje === "") {
      alert("Por favor completa todos los campos.");
      return;
    }

    // Validación simple de email (opcional)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Por favor ingresa un correo válido.");
      return;
    }

    // Simular envío
    console.log("Formulario enviado:");
    console.log({ nombre, email, mensaje });

    // Mostrar mensaje de éxito
    mensajeExito.classList.remove("oculto");

    // Limpiar formulario
    formulario.reset();

    // Ocultar mensaje luego de unos segundos
    setTimeout(() => {
      mensajeExito.classList.add("oculto");
    }, 4000);
  });
});
