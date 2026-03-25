// ===== CUANDO CARGA EL DOM =====
document.addEventListener("DOMContentLoaded", () => {

    // ===== BOTÓN OFERTA =====
    const botonOferta = document.getElementById("btn-oferta");

    botonOferta.addEventListener("click", () => {
        alert("🔥 Oferta especial: 10% de descuento en arroz");
    });

    // ===== FORMULARIO =====
    const form = document.getElementById("formulario");
    const mensaje = document.getElementById("mensaje");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();
        const correo = document.getElementById("correo").value.trim();

        const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (nombre === "" || correo === "") {
            mensaje.textContent = "❌ Todos los campos son obligatorios";
            mensaje.style.color = "red";
        } else if (!emailValido.test(correo)) {
            mensaje.textContent = "❌ Correo no válido";
            mensaje.style.color = "red";
        } else {
            mensaje.textContent = "✅ Formulario enviado correctamente";
            mensaje.style.color = "green";
            form.reset();
        }

        // Oculta mensaje después de 3 segundos
        setTimeout(() => {
            mensaje.textContent = "";
        }, 3000);
    });

    // ===== EFECTOS PRODUCTOS =====
    const productos = document.querySelectorAll("#lista-productos li");

    productos.forEach(item => {
        item.addEventListener("mouseover", () => {
            item.style.color = "#2ecc71";
            item.style.fontWeight = "bold";
        });

        item.addEventListener("mouseout", () => {
            item.style.color = "black";
            item.style.fontWeight = "normal";
        });
    });

});