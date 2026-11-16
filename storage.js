// ==========================================
// MODULO DE ALMACENAMIENTO (storage.js)
// ==========================================

const Storage = {
    // Obtener datos
    obtenerIngresos: function() {
        return JSON.parse(localStorage.getItem("misFinanzasIngresos")) || [];
    },
    
    obtenerGastos: function() {
        return JSON.parse(localStorage.getItem("misFinanzasGastos")) || [];
    },

    // Guardar datos (lo vamos a usar más adelante, pero lo dejamos listo)
    guardarIngresos: function(datos) {
        localStorage.setItem("misFinanzasIngresos", JSON.stringify(datos));
    },
    
    guardarGastos: function(datos) {
        localStorage.setItem("misFinanzasGastos", JSON.stringify(datos));
    }
};