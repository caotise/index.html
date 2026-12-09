// Inicializar EmailJS
emailjs.init({
    publicKey: "JKvoSmRwMrdwtGnVt"
});

// Identificar el formulario
const formulario = document.getElementById("form-contacto");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    // Comprobar los campos obligatorios
    if (!formulario.checkValidity()) {
        formulario.reportValidity();
        return;
    }

    // Protección contra mensajes automáticos
    const trampa = formulario.querySelector('[name="website"]');

    if (trampa && trampa.value.trim() !== "") {
        return;
    }

    const boton = document.getElementById("enviar");
    const estado = document.getElementById("estado-form");

    boton.disabled = true;
    estado.textContent = "Enviando mensaje...";

    emailjs.sendForm(
        "service_jwv0opn",
        "template_rrw9ona",
        formulario
    )
    .then(() => {
        estado.textContent = "¡Tu mensaje se ha enviado correctamente!";
        formulario.reset();
    })
    .catch((error) => {
        console.error("Error al enviar:", error);
        estado.textContent = "No se pudo enviar el mensaje. Inténtalo nuevamente.";
    })
    .finally(() => {
        boton.disabled = false;
    });
});
