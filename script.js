let nombre = document.getElementById("nombre");
let apellido = document.getElementById("apellido");
let edad = document.getElementById("edad");
let telefono = document.getElementById("telefono");

console.log(nombre);
function saludo (){
    alert("Hola "+  nombre.value + " " + apellido.value + 
    ", tienes " + edad.value + " años y tu teléfono es " + telefono.value
    );
}
