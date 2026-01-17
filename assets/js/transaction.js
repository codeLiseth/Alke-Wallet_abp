
let transaccion1 = {
    id: 1,
    glosa: "Compra en línea",
    monto: 50000,
    ingreso: false,
    egreso: true
};

let transaccion2 = {
    id: 2,
    glosa: "Depósito",
    monto: 100000,
    ingreso: true,
    egreso: false
}

let transaccion3 = {
    id: 3,
    glosa: "Transferencia recibida",
    monto: 75000,
    ingreso: true,
    egreso: false
}

let transaccion4 = {
    id: 4,
    glosa: "Compra en línea",
    monto: 55000,
    ingreso: false,
    egreso: true
}

let transaccion5 = {
    id: 5,
    glosa: "Depósito",
    monto: 105000,
    ingreso: true,
    egreso: false
}

let transaccion6 = {
    id: 6,
    glosa: "Transferencia recibida",
    monto: 75700,
    ingreso: true,
    egreso: false
}

let historialTransacciones = [
    transaccion1,
    transaccion2,
    transaccion3,
    transaccion4,
    transaccion5,
    transaccion6
];


$(function () {

    function actualizarHistorial(historial) {

    
        let items = "";

        for (const transaccion of historial) {
            let { glosa, monto, ingreso, egreso } = transaccion;

            let clase = "";

            if (ingreso) {
                clase = "ingreso";
            } else if (egreso) {
                clase = "salida";
            }

            items += `
                <li class="list-group-item ${clase}">
                    ${glosa} - $${monto}
                </li>`;
        }

        $("#lista-transacciones").html(items);
    }

    actualizarHistorial(historialTransacciones);

    $("#filtro").change(function () {

    let valor = $(this).val();

    let filtrado = historialTransacciones.filter(function (transaccion) {

        if (valor === "todos") {
            return true;
        }

        if (valor === "ingreso") {
            return transaccion.ingreso;
        }

        if (valor === "egreso") {
            return transaccion.egreso;
        }

    });

    actualizarHistorial(filtrado);
});

});
