function mostrarMensaje(mensaje,pagina) {
    let mensajeInfo = document.getElementById("mensaje-info");
    mensajeInfo.textContent = mensaje;

    setTimeout(function(){window.location.href= pagina;},1000);
}

document.getElementById("btn-deposit").addEventListener("click", function (event) {
    let mensaje = "redirigiendo a la página de depósitos...";
    mostrarMensaje(mensaje, "deposit.html");
});

document.getElementById("btn-sendmoney").addEventListener("click", function (event) {
    let mensaje = "redirigiendo a la página de envío de dinero...";
    mostrarMensaje(mensaje, "sendmoney.html");
});

document.getElementById("btn-transactions").addEventListener("click", function (event) {
    let mensaje = "redirigiendo a la página de últimos movimientos...";
    mostrarMensaje(mensaje, "transactions.html");
});

function main(){

    document.getElementById("balance-info").textContent = formatearMoneda(balance);
}

main();