$(function () {

    let contactoSeleccionado = null;

    // formulario contacto
    $("#btn-agregar").click(function () {
        $("#modal-contacto").removeClass("d-none");
    });

    // Guardar contacto
    $("#guardar-contacto").click(function () {

        let nombre = $("#nombre").val();
        let cbu = $("#cbu").val();
        let alias = $("#alias").val();
        let banco = $("#banco").val();

        if (!nombre || !cbu || !alias || !banco) {
            alert("Debe completar todos los campos");
            return;
        }

        let nuevoContacto = `
            <li class="list-group-item contacto-item">
                <div class="contact-info">
                    <span class="contact-name">${nombre}</span>
                    <span class="contact-details">
                        CBU: ${cbu}, Alias: ${alias}, Banco: ${banco}
                    </span>
                </div>
            </li>
        `;

        $("#contactList").append(nuevoContacto);
        $("#modal-contacto").addClass("d-none");
        $("#nombre, #cbu, #alias, #banco").val("");
    });

    // Seleccionar contacto
    $("#contactList").on("click", ".contacto-item", function () {
        $(".contacto-item").removeClass("active");
        $(this).addClass("active");
        contactoSeleccionado = $(this).find(".contact-name").text();
    });

    // formulario de transferencia
    $("#btn-enviar").click(function () {

        if (!contactoSeleccionado) {
            alert("Debe seleccionar un contacto");
            return;
        }

        $("#form-transferencia").removeClass("d-none");
    });

    // Confirmar transferencia
    $("#btn-confirmar-transferencia").click(function () {

        let monto = Number($("#monto-transferencia").val());
        let mensaje = $("#mensaje-transferencia").val();

        if (monto <= 0) {
            alert("Ingrese un monto válido");
            return;
        }

        agregarBalance(-monto);
        actualizarMontoInfo();

        $("#form-transferencia").addClass("d-none");
    });

});