// cambiar contenidos a elementos unicos
const caja1= document.getElementById("caja-unica");
const texto =document.querySelector("#texto");

caja1.innerText= "cambio en el texto #1 con innertText";
caja1.innerHTML= "cambio en el texto #2 con innertHTML";
caja1.textContent= "cambio en el texto #3 con textContent";
texto.textContent="Manipulacion de css y clases"; 

// cambiar contenidos a elementos multiples

const cajas2 = document.querySelectorAll(".caja-contenido");
cajas2.forEach((caja, index) => {
    caja.textContent='caja multiple número ' + index;
    caja.style.color='red';
    caja.style.fontSize = '30px';
    caja.style.textAlign= 'right';
});


