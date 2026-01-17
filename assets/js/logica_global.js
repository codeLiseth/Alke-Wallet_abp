
let balance = 0;

if(localStorage.getItem("balance")){
    balance = Number(localStorage.getItem("balance"));
}else {
    balance = 40_000;
    localStorage.setItem("balance", balance);
}

function formatearMoneda(valor){
    let formatoBalance = valor.toLocaleString("es-CL", { style: "currency", currency: "CLP" });

    return formatoBalance;
}

function agregarBalance(monto){
    balance = balance + monto;
    // balance += monto;

    localStorage.setItem("balance",balance);
    alert("Su nuevo saldo es: " + formatearMoneda(balance));
}

function retirarBalance(monto){

    if(balance < monto){
        alert("Usted no tiene saldo suficiente para esta operación.")
    }else {
        balance = balance - monto;
        localStorage.setItem("balance",balance);
        alert(`Se ha descontacto un monto de (${formatearMoneda(monto)}), quedando un saldo de: ${formatearMoneda(balance)}`);
    }
    
    // balance -= monto;
}