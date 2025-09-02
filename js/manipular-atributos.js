const face = document.getElementById('facebook')
const img = document.querySelector('#imagen-unica')

face.innerHTML= '<img src="img/facebook.png" alt="Facebook" width="30">'
img.setAttribute("alt", "Texto alternativo agregado por JS")
face.setAttribute('href', 'https://www.facebook.com/')