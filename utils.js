// ==========================================
// MODULO DE UTILIDADES (utils.js)
// ==========================================

const Utils = {
    
    // 1. Función para las notificaciones flotantes
    mostrarToast: function(mensaje) {
        const container = document.getElementById("toast-container");
        if (!container) {
            console.warn("Falta el <div id='toast-container'></div> en el HTML");
            return;
        }

        const toast = document.createElement("div");
        toast.className = "toast";
        toast.innerHTML = `✅ ${mensaje}`;

        container.appendChild(toast);

        // Animación de entrada
        setTimeout(() => toast.classList.add("show"), 10);

        // Desaparecer a los 3 segundos
        setTimeout(() => {
            toast.classList.remove("show");
            setTimeout(() => toast.remove(), 300); 
        }, 3000);
    },

    // 2. Formatear dinero
    formatearDinero: function(valor) {
        return new Intl.NumberFormat("es-AR", {
            style: "currency",
            currency: "ARS",
            maximumFractionDigits: 0
        }).format(valor);
    },

    // 3. Formatear fecha
    formatearFecha: function(fecha) {
        if (!fecha) return ""; 
        const partes = fecha.split("-");
        return `${partes[2]}/${partes[1]}/${partes[0]}`;
    }
};