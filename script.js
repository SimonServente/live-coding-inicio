// Vamos a construir la interactividad paso a paso durante la clase.
console.log ("Un mensaje!");
console.log ("segundo mensaje");

const botonSaludo = document.querySelector("#boton-saludo");
const saludo = document.querySelector("#mensaje");

const miNombre = "Simon";
const cambioTema = document.querySelector("#boton-tema");

console.log (botonSaludo);

botonSaludo.addEventListener("click",function(){
    console.log("hiciste click!");
    saludo.textContent = "hola buenos dias " + miNombre;
});

cambioTema.addEventListener("click",function(){
    document.body.classList.toggle ("tema-oscuro");
});

