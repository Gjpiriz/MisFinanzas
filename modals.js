// ==========================================
// LÓGICA DE MODALES (modals.js)
// ==========================================

// Esperamos a que el HTML cargue por completo
document.addEventListener("DOMContentLoaded", function () {
    
    let tipoEdicion = null;
    let idEdicion = null;

    const editModal = document.getElementById("editModal");
    const modalDescription = document.getElementById("modalDescription");
    const modalAmount = document.getElementById("modalAmount");
    const modalSaveBtn = document.getElementById("modalSaveBtn");
    const modalCancelBtn = document.getElementById("modalCancelBtn");

    // Función para ABRIR el modal (la llaman desde apps.js)
    window.abrirModalEdicion = function(tipo, id, descripcion, importe) {
        tipoEdicion = tipo;
        idEdicion = id;
        
        modalDescription.value = descripcion;
        modalAmount.value = importe;
        
        editModal.classList.add("active");
    };

    // Función para CERRAR el modal
    function cerrarModal() {
        editModal.classList.remove("active");
        tipoEdicion = null;
        idEdicion = null;
    }

    // Evento Cancelar
    if (modalCancelBtn) {
        modalCancelBtn.addEventListener("click", cerrarModal);
    }

    // Cerrar si se hace clic fuera del cuadro blanco
    if (editModal) {
        editModal.addEventListener("click", function(e) {
            if (e.target === editModal) {
                cerrarModal();
            }
        });
    }

        // Evento Guardar
    if (modalSaveBtn) {
        modalSaveBtn.addEventListener("click", function() {
            const nuevaDesc = modalDescription.value.trim();
            const nuevoImporte = Number(modalAmount.value);
            
            // 1. Calculamos la fecha de HOY automáticamente
            const nuevaFecha = new Date().toISOString().split('T')[0];

            if (!nuevaDesc || !nuevoImporte || nuevoImporte <= 0) {
                Utils.mostrarToast("Por favor, ingresá datos válidos.");
                return;
            }

            // Actualizamos los datos según corresponda
            if (tipoEdicion === "ingreso") {
                let ingresos = Storage.obtenerIngresos();
                const index = ingresos.findIndex(item => item.id === idEdicion);
                if (index !== -1) {
                    ingresos[index].descripcion = nuevaDesc;
                    ingresos[index].importe = nuevoImporte;
                    ingresos[index].fecha = nuevaFecha; // Guarda la fecha de hoy
                    Storage.guardarIngresos(ingresos);
                }
            } else if (tipoEdicion === "gasto") {
                let gastos = Storage.obtenerGastos();
                const index = gastos.findIndex(item => item.id === idEdicion);
                if (index !== -1) {
                    gastos[index].descripcion = nuevaDesc;
                    gastos[index].importe = nuevoImporte;
                    gastos[index].fecha = nuevaFecha; // Guarda la fecha de hoy
                    Storage.guardarGastos(gastos);
                }
            }

            // Cerramos el modal
            cerrarModal();

            // 2. Actualizamos la memoria de apps.js
            if (window.recargarDatos) window.recargarDatos();

            // 3. Refrescamos la pantalla al instante
            if (window.mostrarIngresos) window.mostrarIngresos();
            if (window.mostrarGastos) window.mostrarGastos();
            if (window.mostrarHistorial) window.mostrarHistorial();
            if (window.actualizarResumen) window.actualizarResumen();
                        // 4. Mostramos el cartelito verde
            Utils.mostrarToast("Movimiento editado correctamente.");
        });
    } 
}); 