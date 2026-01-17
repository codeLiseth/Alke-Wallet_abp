
function actualizarMontoInfo(){
    document.getElementById("balance-info").textContent = formatearMoneda(balance);
}

const formDeposito = document.getElementById("form-deposito");


formDeposito.addEventListener("submit", function(event){
    event.preventDefault();

    let monto = document.getElementById("monto").value;

    monto = Number(monto)

    agregarBalance(monto);
    actualizarMontoInfo();

});



function main() {
    actualizarMontoInfo();
}

main();



function main(){

    document.getElementById("balance-info").textContent = formatearMoneda(balance);
}

main();