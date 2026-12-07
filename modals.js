// ==========================================
// LÓGICA DE MODALES (modals.js)
// ==========================================

document.addEventListener("DOMContentLoaded", function () {
    
    // ------------------------------------------
    // 1. MODAL DE EDICIÓN
    // ------------------------------------------
    let tipoEdicion = null;
    let idEdicion = null;

    const editModal = document.getElementById("editModal");
    const modalDescription = document.getElementById("modalDescription");
    const modalAmount = document.getElementById("modalAmount");
    const modalSaveBtn = document.getElementById("modalSaveBtn");
    const modalCancelBtn = document.getElementById("modalCancelBtn");

    window.abrirModalEdicion = function(tipo, id, descripcion, importe) {
        tipoEdicion = tipo;
        idEdicion = id;
        modalDescription.value = descripcion;
        modalAmount.value = importe;
        editModal.classList.add("active");
    };

    function cerrarModal() {
        editModal.classList.remove("active");
        tipoEdicion = null;
        idEdicion = null;
    }

    if (modalCancelBtn) {
        modalCancelBtn.addEventListener("click", cerrarModal);
    }

    if (editModal) {
        editModal.addEventListener("click", function(e) {
            if (e.target === editModal) cerrarModal();
        });
    }

    if (modalSaveBtn) {
        modalSaveBtn.addEventListener("click", function() {
            const nuevaDesc = modalDescription.value.trim();
            const nuevoImporte = Number(modalAmount.value);
            
            // Calculamos la fecha de HOY automáticamente
            const nuevaFecha = new Date().toISOString().split('T')[0];

            if (!nuevaDesc || !nuevoImporte || nuevoImporte <= 0) {
                Utils.mostrarToast("Por favor, ingresá datos válidos.");
                return;
            }

            if (tipoEdicion === "ingreso") {
                let ingresos = Storage.obtenerIngresos();
                const index = ingresos.findIndex(item => item.id === idEdicion);
                if (index !== -1) {
                    ingresos[index].descripcion = nuevaDesc;
                    ingresos[index].importe = nuevoImporte;
                    ingresos[index].fecha = nuevaFecha; 
                    Storage.guardarIngresos(ingresos);
                }
            } else if (tipoEdicion === "gasto") {
                let gastos = Storage.obtenerGastos();
                const index = gastos.findIndex(item => item.id === idEdicion);
                if (index !== -1) {
                    gastos[index].descripcion = nuevaDesc;
                    gastos[index].importe = nuevoImporte;
                    gastos[index].fecha = nuevaFecha;
                    Storage.guardarGastos(gastos);
                }
            }

            cerrarModal();

            // Actualizamos memoria y pantalla
            if (window.recargarDatos) window.recargarDatos();
            if (window.mostrarIngresos) window.mostrarIngresos();
            if (window.mostrarGastos) window.mostrarGastos();
            if (window.mostrarHistorial) window.mostrarHistorial();
            if (window.actualizarResumen) window.actualizarResumen();
            
            Utils.mostrarToast("Movimiento editado correctamente.");
        });
    }

    // ------------------------------------------
    // 2. MODAL DE ELIMINACIÓN
    // ------------------------------------------
    let tipoEliminar = null;
    let idEliminar = null;

    const deleteModal = document.getElementById("deleteModal");
    const deleteCancelBtn = document.getElementById("deleteCancelBtn");
    const deleteConfirmBtn = document.getElementById("deleteConfirmBtn");

    window.abrirModalEliminar = function(tipo, id) {
        tipoEliminar = tipo;
        idEliminar = id;
        deleteModal.classList.add("active");
    };

    function cerrarModalEliminar() {
        deleteModal.classList.remove("active");
        tipoEliminar = null;
        idEliminar = null;
    }

    if (deleteCancelBtn) deleteCancelBtn.addEventListener("click", cerrarModalEliminar);

    if (deleteModal) {
        deleteModal.addEventListener("click", function(e) {
            if (e.target === deleteModal) cerrarModalEliminar();
        });
    }

    if (deleteConfirmBtn) {
        deleteConfirmBtn.addEventListener("click", function() {
            
            if (tipoEliminar === "ingreso") {
                let ingresos = Storage.obtenerIngresos();
                ingresos = ingresos.filter(item => item.id !== idEliminar);
                Storage.guardarIngresos(ingresos);
            } else if (tipoEliminar === "gasto") {
                let gastos = Storage.obtenerGastos();
                gastos = gastos.filter(item => item.id !== idEliminar);
                Storage.guardarGastos(gastos);
            }

            cerrarModalEliminar();

            if (window.recargarDatos) window.recargarDatos();
            if (window.mostrarIngresos) window.mostrarIngresos();
            if (window.mostrarGastos) window.mostrarGastos();
            if (window.mostrarHistorial) window.mostrarHistorial();
            if (window.actualizarResumen) window.actualizarResumen();
            
            Utils.mostrarToast("Movimiento eliminado correctamente.");
        });
    }

}); // Cierre del DOMContentLoaded