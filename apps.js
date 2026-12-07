// ==========================================
// MIS FINANZAS
// Navegación + Ingresos + Gastos + Resumen
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const currentDate = document.getElementById("currentDate");
   


    // ==========================================
    // DATOS
    // ==========================================
    let ingresos = Storage.obtenerIngresos();
    let gastos = Storage.obtenerGastos();
     
        // Función para actualizar la memoria cuando editamos
    window.recargarDatos = function() {
        ingresos = Storage.obtenerIngresos();
        gastos = Storage.obtenerGastos();
    };

    // ==========================================
    // FECHA ACTUAL
    // ==========================================

    const fechaActual = new Date();

    currentDate.textContent = fechaActual.toLocaleDateString("es-AR", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });


   

    // ==========================================
    // MENÚ CELULAR
    // ==========================================

    if (mobileMenu) {

        mobileMenu.addEventListener("click", function () {

            sidebar.classList.toggle("movile-open");

        });

    }


    // ==========================================
    // AGREGAR MOVIMIENTO
    // ==========================================

    const addMovement = document.getElementById("addMovement");

    if (addMovement) {

        addMovement.addEventListener("click", function () {

            mostrarSeccion("gastos");

        });

    }


        // ==========================================
    // INGRESOS
    // ==========================================

    const saveIncome = document.getElementById("saveIncome");

    if (saveIncome) {
        saveIncome.addEventListener("click", function () {

            const fecha = document.getElementById("incomeDate").value;
            const descripcion = document.getElementById("incomeDescription").value.trim();
            const categoria = document.getElementById("incomeCategory").value;
            const importe = Number(document.getElementById("incomeAmount").value);

            if (!fecha || !descripcion || !importe || importe <= 0) {
                Utils.mostrarToast("Por favor completá la fecha, descripción e importe.");
                return;
            }

            const nuevoIngreso = {
                id: Date.now(),
                fecha: fecha,
                descripcion: descripcion,
                categoria: categoria,
                importe: importe
            };

            ingresos.push(nuevoIngreso);
            Storage.guardarIngresos(ingresos);

            window.mostrarIngresos();
            window.mostrarHistorial();
            window.actualizarResumen();

            document.getElementById("incomeDescription").value = "";
            document.getElementById("incomeAmount").value = "";

            Utils.mostrarToast("Ingreso guardado correctamente.");
        });
    }


    // ==========================================
    // MOSTRAR INGRESOS
    // ==========================================

    window.mostrarIngresos = function() {

        const incomeList = document.getElementById("incomeList");

        if (!incomeList) return;

        if (ingresos.length === 0) {
            incomeList.innerHTML = `
                <div class="empty-state">
                    <div>💵</div>
                    <h3>Todavía no hay ingresos</h3>
                    <p>Cuando registres un ingreso aparecerá aquí.</p>
                </div>
            `;
            return;
        }

        incomeList.innerHTML = "";

        ingresos.forEach(function (ingreso) {

            const item = document.createElement("div");
            item.className = "movement-item";

            item.innerHTML = `
                <div class="movement-info">
                    <strong>${ingreso.descripcion}</strong>
                    <small>
                        ${ingreso.categoria}
                        ·
                        ${Utils.formatearFecha(ingreso.fecha)}
                    </small>
                </div>

                <div class="movement-amount">
                    + ${Utils.formatearDinero(ingreso.importe)}
                </div>

                <button class="edit-button" data-id="${ingreso.id}" title="Editar ingreso">
                    ✏️
                </button>

                <button class="delete-button" data-id="${ingreso.id}" title="Eliminar ingreso">
                    🗑️
                </button>
            `;

            incomeList.appendChild(item);
        });

        // Botones editar
        const editButtons = incomeList.querySelectorAll(".edit-button");
        editButtons.forEach(function (button) {
            button.addEventListener("click", function () {
                const id = Number(button.dataset.id);
                window.editarIngreso(id);
            });
        });

        // Botones eliminar
        const deleteButtons = incomeList.querySelectorAll(".delete-button");
        deleteButtons.forEach(function (button) {
            button.addEventListener("click", function () {
                const id = Number(button.dataset.id);
                window.eliminarIngreso(id);
            });
        });
    }; // <-- Ojo con este punto y coma


    // ==========================================
    // EDITAR INGRESO
    // ==========================================

    window.editarIngreso = function(id) {
        const ingreso = ingresos.find(function (item) { return item.id === id; });
        if (!ingreso) return;
        window.abrirModalEdicion("ingreso", id, ingreso.descripcion, ingreso.importe);
    };


    // ==========================================
    // ELIMINAR INGRESO
    // ==========================================

    window.eliminarIngreso = function(id) {

        const confirmar = confirm("¿Querés eliminar este ingreso?");
        if (!confirmar) return;

        ingresos = ingresos.filter(function (ingreso) {
            return ingreso.id !== id;
        });

        Storage.guardarIngresos(ingresos);

        window.mostrarIngresos();
        window.mostrarHistorial();
        window.actualizarResumen();
    };


       // ==========================================
    // GASTOS
    // ==========================================

    const saveExpense = document.getElementById("saveExpense");

    if (saveExpense) {

        saveExpense.addEventListener("click", function () {

            const fecha = document.getElementById("expenseDate").value;
            const descripcion = document.getElementById("expenseDescription").value.trim();
            const categoria = document.getElementById("expenseCategory").value;
            const importe = Number(document.getElementById("expenseAmount").value);

            if (!fecha || !descripcion || !importe || importe <= 0) {
                Utils.mostrarToast("Por favor completá la fecha, descripción e importe.");
                return;
            }

            const nuevoGasto = {
                id: Date.now(),
                fecha: fecha,
                descripcion: descripcion,
                categoria: categoria,
                importe: importe
            };

            gastos.push(nuevoGasto);
            Storage.guardarGastos(gastos);

            window.mostrarGastos();
            window.mostrarHistorial();
            window.actualizarResumen();

            document.getElementById("expenseDescription").value = "";
            document.getElementById("expenseAmount").value = "";

            Utils.mostrarToast("Gasto guardado correctamente.");
        });
    }


    // ==========================================
    // MOSTRAR GASTOS
    // ==========================================

    window.mostrarGastos = function() {

        const expenseList = document.getElementById("expenseList");

        if (!expenseList) return;

        if (gastos.length === 0) {
            expenseList.innerHTML = `
                <div class="empty-state">
                    <div>💸</div>
                    <h3>Todavía no hay gastos</h3>
                    <p>Cuando registres un gasto aparecerá aquí.</p>
                </div>
            `;
            return;
        }

        expenseList.innerHTML = "";

        gastos.forEach(function (gasto) {

            const item = document.createElement("div");
            item.className = "movement-item";

            item.innerHTML = `
                <div class="movement-info">
                    <strong>${gasto.descripcion}</strong>
                    <small>
                        ${gasto.categoria}
                        ·
                        ${Utils.formatearFecha(gasto.fecha)}
                    </small>
                </div>

                <div class="movement-amount">
                    - ${Utils.formatearDinero(gasto.importe)}
                </div>

                <button class="edit-button" data-id="${gasto.id}" title="Editar gasto">
                    ✏️
                </button>

                <button class="delete-button" data-id="${gasto.id}" title="Eliminar gasto">
                    🗑️
                </button>
            `;

            expenseList.appendChild(item);
        });

        // Botones editar
        const editButtons = expenseList.querySelectorAll(".edit-button");
        editButtons.forEach(function (button) {
            button.addEventListener("click", function () {
                const id = Number(button.dataset.id);
                window.editarGasto(id);
            });
        });

        // Botones eliminar
        const deleteButtons = expenseList.querySelectorAll(".delete-button");
        deleteButtons.forEach(function (button) {
            button.addEventListener("click", function () {
                const id = Number(button.dataset.id);
                window.eliminarGasto(id);
            });
        });
    }; // <-- Punto y coma importante acá


    // ==========================================
    // EDITAR GASTO
    // ==========================================

    window.editarGasto = function(id) {
        const gasto = gastos.find(function (item) { return item.id === id; });
        if (!gasto) return;
        window.abrirModalEdicion("gasto", id, gasto.descripcion, gasto.importe);
    };


    // ==========================================
    // ELIMINAR GASTO
    // ==========================================

    window.eliminarGasto = function(id) {

        const confirmar = confirm("¿Querés eliminar este gasto?");
        if (!confirmar) return;

        gastos = gastos.filter(function (gasto) {
            return gasto.id !== id;
        });

        Storage.guardarGastos(gastos);

        window.mostrarGastos();
        window.mostrarHistorial();
        window.actualizarResumen();
    };  
    // ==========================================
    // HISTORIAL
    // ==========================================

    window.mostrarHistorial = function() {

        const historyList = document.getElementById("historyList");

        if (!historyList) {
            return;
    };    
        

    // ==========================================
    // ==========================================
// TEXTO DE BÚSQUEDA Y FILTRO
// ==========================================

const searchHistory =
    document.getElementById("searchHistory");

const textoBusqueda =
    searchHistory
        ? searchHistory.value.toLowerCase().trim()
        : "";


const filtroActivo =
    document.querySelector(".history-filter.active");

const tipoFiltro =
    filtroActivo
        ? filtroActivo.dataset.filter
        : "todos";


    // ==========================================
    // CREAR LISTA DE MOVIMIENTOS
    // ==========================================

    let movimientos = [];


    // Agregar ingresos

    ingresos.forEach(function (ingreso) {

        movimientos.push({

            id: ingreso.id,
            tipo: "Ingreso",
            fecha: ingreso.fecha,
            descripcion: ingreso.descripcion,
            categoria: ingreso.categoria,
            importe: ingreso.importe

        });

    });


    // Agregar gastos

    gastos.forEach(function (gasto) {

        movimientos.push({

            id: gasto.id,
            tipo: "Gasto",
            fecha: gasto.fecha,
            descripcion: gasto.descripcion,
            categoria: gasto.categoria,
            importe: gasto.importe

        });

    });


    // ==========================================
    // SI NO HAY MOVIMIENTOS
    // ==========================================

    if (movimientos.length === 0) {

        historyList.innerHTML = `
            <div class="empty-state">
                <div>📋</div>
                <h3>No hay movimientos</h3>
                <p>Los ingresos y gastos registrados aparecerán aquí.</p>
            </div>
        `;

        return;
    }

   // ==========================================
// FILTRAR POR TIPO
// ==========================================

if (tipoFiltro === "ingresos") {

    movimientos = movimientos.filter(function (movimiento) {

        return movimiento.tipo === "Ingreso";

    });

}

if (tipoFiltro === "gastos") {

    movimientos = movimientos.filter(function (movimiento) {

        return movimiento.tipo === "Gasto";

    });

}


    // ==========================================
    // FILTRAR POR BÚSQUEDA
    // ==========================================

    const movimientosFiltrados =
        movimientos.filter(function (movimiento) {

            return (
                movimiento.descripcion.toLowerCase().includes(textoBusqueda) ||
                movimiento.categoria.toLowerCase().includes(textoBusqueda) ||
                movimiento.tipo.toLowerCase().includes(textoBusqueda)
            );

        });


    // ==========================================
    // SI NO SE ENCONTRARON RESULTADOS
    // ==========================================

    if (movimientosFiltrados.length === 0) {

        historyList.innerHTML = `
            <div class="empty-state">
                <div>🔎</div>
                <h3>No se encontraron movimientos</h3>
                <p>Probá con otra palabra.</p>
            </div>
        `;

        return;
    }


    // ==========================================
    // ORDENAR POR FECHA
    // ==========================================

    movimientosFiltrados.sort(function (a, b) {

        return new Date(b.fecha) - new Date(a.fecha);

    });


    // ==========================================
    // MOSTRAR RESULTADOS
    // ==========================================

    historyList.innerHTML = "";


    movimientosFiltrados.forEach(function (movimiento) {

        const item =
            document.createElement("div");

        item.className = "movement-item";


        const signo =
            movimiento.tipo === "Ingreso"
                ? "+"
                : "-";


        item.innerHTML = `

            <div class="movement-info">

                <strong>
                    ${movimiento.descripcion}
                </strong>

                <small>
                    ${movimiento.tipo}
                    ·
                    ${movimiento.categoria}
                    ·
                    ${Utils.formatearFecha(movimiento.fecha)}
                </small>

            </div>

            <div class="movement-amount">
                ${signo} ${Utils.formatearDinero(movimiento.importe)}
            </div>

        `;


        historyList.appendChild(item);

    });

}
 // ==========================================
// BUSCADOR DEL HISTORIAL
// ==========================================

const searchHistory =
    document.getElementById("searchHistory");

if (searchHistory) {

    searchHistory.addEventListener("input", function () {

        mostrarHistorial();

    });

}

  // ==========================================
// FILTROS DEL HISTORIAL
// ==========================================

const historyFilters =
    document.querySelectorAll(".history-filter");

historyFilters.forEach(function (boton) {

    boton.addEventListener("click", function () {

        historyFilters.forEach(function (otroBoton) {
            otroBoton.classList.remove("active");
        });

        boton.classList.add("active");

        mostrarHistorial();

    });

});

    // ==========================================
    // ACTUALIZAR RESUMEN
    // ==========================================

    window.actualizarResumen = function() {

        let totalIngresos = 0;
        let totalGastos = 0;


        ingresos.forEach(function (ingreso) {

            totalIngresos += ingreso.importe;

        });


        gastos.forEach(function (gasto) {

            totalGastos += gasto.importe;

        });

        // ==========================================
// GASTOS POR CATEGORÍA
// ==========================================

const gastosPorCategoria = {};

gastos.forEach(function (gasto) {

    if (!gastosPorCategoria[gasto.categoria]) {

        gastosPorCategoria[gasto.categoria] = 0;

    }

    gastosPorCategoria[gasto.categoria] += gasto.importe;

});

  
    // ==========================================
    // MOSTRAR GASTOS POR CATEGORÍA
    // ==========================================

    const categorySummary =
        document.getElementById("categorySummary");

    if (categorySummary) {

        categorySummary.innerHTML = "";

        const categorias =
            Object.keys(gastosPorCategoria);

        if (categorias.length === 0) {

            categorySummary.innerHTML = `
                <div class="empty-state">
                    <div>📊</div>
                    <h3>No hay gastos registrados</h3>
                    <p>Cuando registres gastos aparecerán aquí.</p>
                </div>
            `;

        } else {

            categorias.forEach(function (categoria) {

                const total =
                    gastosPorCategoria[categoria];

                let porcentajeCategoria = 0;

                if (totalGastos > 0) {
                    porcentajeCategoria =
                        (total / totalGastos) * 100;
                }

                const item =
                    document.createElement("div");

                item.className = "category-item";

                item.innerHTML = `
                    <div class="category-info">
                        <div class="category-details">
                            <span>${categoria}</span>
                            <strong>
                                ${Utils.formatearDinero(total)}
                                · ${porcentajeCategoria.toFixed(0)}%
                            </strong>
                        </div>

                        <div class="category-progress">
                            <div
                                class="category-progress-bar"
                                style="width: ${porcentajeCategoria}%">
                            </div>
                        </div>
                    </div>
                `;

                categorySummary.appendChild(item);

            });

        }

    }


        const disponible =
            totalIngresos - totalGastos;


        let porcentaje = 0;

        if (totalIngresos > 0) {

            porcentaje =
                (disponible / totalIngresos) * 100;

        }


        document.getElementById("totalIncome").textContent =
            Utils.formatearDinero(totalIngresos);

        document.getElementById("totalExpenses").textContent =
            Utils.formatearDinero(totalGastos);

        document.getElementById("balance").textContent =
            Utils.formatearDinero(disponible);

        document.getElementById("percentage").textContent =
            Math.max(0, porcentaje).toFixed(0) + "%";


        const progressBar =
            document.getElementById("progressBar");

        if (progressBar) {

            progressBar.style.width =
                Math.max(0, Math.min(100, porcentaje)) + "%";

        }


        const financialStatus =
            document.getElementById("financialStatus");


        if (totalIngresos === 0) {

            financialStatus.textContent =
                "Sin ingresos registrados";

        }

        else if (porcentaje <= 10) {

            financialStatus.textContent =
                "⚠️ Atención: queda muy poco dinero disponible.";

        }

        else if (porcentaje <= 30) {

            financialStatus.textContent =
                "⚠️ Tené cuidado con tus gastos.";

        }

        else {

            financialStatus.textContent =
                "✓ Tenés dinero disponible.";

        }


        const alertPanel =
            document.getElementById("alertPanel");

        const alertMessage =
            document.getElementById("alertMessage");


        if (totalIngresos > 0 && porcentaje <= 10) {

            alertPanel.style.display = "flex";

            alertMessage.textContent =
                "⚠️ Atención: solamente queda el 10% o menos de tus ingresos disponibles.";

        }

        else {

            alertPanel.style.display = "flex";

            alertMessage.textContent =
                "Cuando tus fondos disponibles lleguen al 10% de tus ingresos, vas a recibir una alerta.";

        }

    }



    // ==========================================
    // INICIAR
    // ==========================================

    mostrarIngresos();

    mostrarGastos();
    mostrarHistorial();
    actualizarResumen();

       window.mostrarSeccion("inicio");

});