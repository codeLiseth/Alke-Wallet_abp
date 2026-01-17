// 1. Agrega un evento al botón "Iniciar sesión".

//CAPTURAMOS EL ELEMENTO POR SU ID
const formLogin = document.getElementById("form-login");

//AGREGR EL EVENTO AL ELEMENTO CAPTURA
formLogin.addEventListener("submit", function (event) {
    //detengo el evento por defecto
    event.preventDefault();

    //desde aquí creo la lógica que piden 
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    //Implementar funcionalidad de validar las credenciales
    if (email=="admin@admin.com" && password=="123456") {
        //ESTE BLOQUE SE EJECUTA SI LAS CONDICIONES SIN VERDADERAS
        // - mostra un mensaje de éxito y redirige a la pantalla del menú principal (menu.html).

        alert("Login exitoso.");

        location.href = "menu.html";
    }
    else {
        //SE EJECUTANDO CUANDO NO SE CUMPLAN LAS CONDICIONES ANTERIORES
        //- Si las credenciales son incorrectas, mostrar un mensaje de error.
        alert("Email y/o contraseña incorrectos.");
    }

});
