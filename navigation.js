// ==========================================
// MODULO DE NAVEGACIÓN (navigation.js)
// ==========================================

document.addEventListener("DOMContentLoaded", function () {
    const menuItems = document.querySelectorAll(".menu-item");
    const quickButtons = document.querySelectorAll(".quick-button");
    const sections = document.querySelectorAll(".section");
    const pageTitle = document.getElementById("pageTitle");
    const mobileMenu = document.getElementById("mobileMenu");
    const sidebar = document.querySelector(".sidebar");
    const backButton = document.getElementById("backButton");

    let historialNavegacion = [];
    let seccionActual = "inicio";

    // Función global para cambiar de sección
    window.mostrarSeccion = function (nombreSeccion, esVolver = false) {

        if (nombreSeccion === seccionActual && !esVolver) {
            return;
        }

        if (!esVolver) {
            historialNavegacion.push(seccionActual);
        }
        seccionActual = nombreSeccion;

        // Ocultar todas y mostrar la seleccionada
        sections.forEach(function (section) {
            section.classList.remove("active-section");
        });

        const seccionSeleccionada = document.getElementById(nombreSeccion);
        if (seccionSeleccionada) {
            seccionSeleccionada.classList.add("active-section");
        }

        // Actualizar menú activo
        menuItems.forEach(function (item) {
            item.classList.remove("active");
            if (item.dataset.section === nombreSeccion) {
                item.classList.add("active");
            }
        });

        // Cambiar el título
        const botonActivo = document.querySelector(`.menu-item[data-section="${nombreSeccion}"]`);
        if (botonActivo && pageTitle) {
            pageTitle.textContent = botonActivo.innerText.trim();
        }

        // Cerrar menú en móvil
        if (window.innerWidth <= 700) {
            sidebar.classList.remove("mobile-open");
        }

        // Mostrar u ocultar el botón Volver
        if (backButton) {
            backButton.style.display = historialNavegacion.length > 0 ? "flex" : "none";
        }
    };

    // Evento Volver (El que te daba error)
    if (backButton) {
        backButton.addEventListener("click", function() {
            if (historialNavegacion.length > 0) {
                const seccionAnterior = historialNavegacion.pop();
                window.mostrarSeccion(seccionAnterior, true);
            }
        });
    }

    // Eventos del Menú
    menuItems.forEach(function (item) {
        item.addEventListener("click", function () {
            window.mostrarSeccion(item.dataset.section);
        });
    });

    // Eventos de Acciones Rápidas
    quickButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            window.mostrarSeccion(button.dataset.section);
        });
    });

    // Abrir/Cerrar menú celular
    if (mobileMenu) {
        mobileMenu.addEventListener("click", function () {
            sidebar.classList.toggle("mobile-open");
        });
    }

        // Botón "Agregar movimiento"
    const addMovement = document.getElementById("addMovement");
    if (addMovement) {
        addMovement.addEventListener("click", function () {
            window.mostrarSeccion("gastos");
        });
    }

    // Botón para cerrar la app (PWA)
    const closeAppBtn = document.getElementById("closeAppBtn");
    if (closeAppBtn) {
        closeAppBtn.addEventListener("click", function() {
            // Intentamos cerrar la ventana (funciona en PWA de Android)
            window.close();
            
            // Si el navegador lo bloquea (como en PC o iOS), mostramos un aviso
            setTimeout(() => {
                if (window.mostrarToast) {
                    window.mostrarToast("Para salir, usá el botón de Inicio del celular.");
                }
            }, 100);
        });
    }

}); // <-- Este cierre se mantiene al final de todo