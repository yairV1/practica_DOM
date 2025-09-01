// manipulacion de un solo bicho
const cajab3= document.getElementById('estilos-unicos')
    cajab3.style.background = '#000';
    cajab3.style.color= '#fff';
    cajab3.style.textAlign='center';
    cajab3.style.fontSize='25px';
// cambiar estilos a elementos multiples teniendo en cuenta su contenedor padre
const unica = document.getElementById("estilos-unicos");
unica.style.backgroundColor = "#000 ";
unica.style.padding = "15px";
unica.style.borderRadius = "8px";
// vamos a utilazar para poner una clase activo
unica.classList.add("active");
// manipulacion de clases
const cajas = document.querySelectorAll("#estilos .caja");
cajas.forEach((caja, index) => {
  caja.style.border = '2px solid purple';
});

