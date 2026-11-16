// ==========================================
// MODULO DE UTILIDADES (utils.js)
// ==========================================

const Utils = {
    
    formatearDinero: function(valor) {
        return new Intl.NumberFormat("es-AR", {
            style: "currency",
            currency: "ARS",
            maximumFractionDigits: 0
        }).format(valor);
    },

    formatearFecha: function(fecha) {
        if (!fecha) return ""; // Un pequeño seguro por si viene vacío
        const partes = fecha.split("-");
        return `${partes[2]}/${partes[1]}/${partes[0]}`;
    }
};