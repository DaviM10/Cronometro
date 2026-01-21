var miles = 0
var seg = 0
var min = 0
var hr = 0
var tempo = 10
var cron
   
function iniciar() {
cron = setInterval(timer, tempo)
}

function  parar() {
clearInterval(cron)
}

function marcar() {
const tempoAtual = document.getElementById('txtcronometro').innerText
const marcador = document.getElementById('marcador')
const novoMarcador = document.createElement('div')
novoMarcador.innerText = tempoAtual
marcador.appendChild(novoMarcador)  

}


function resetar() {
seg = 0; min = 0; hr = 0
document.getElementById('txtcronometro').innerText = '00:00:00'
document.getElementById('marcador').innerText = ''
parar()
}

function timer() {
miles += 10
if (miles == 1000) {
miles = 0
seg++
}
if (seg == 60) {
seg = 0
min++
}
if (min == 60) {
min = 0
hr++
}
var format = 
  (hr < 10 ? '0' + hr : hr) + ':' + 
  (min < 10 ? '0' + min : min) + ':' + 
  (seg < 10 ? '0' + seg : seg) + '.' + 
  (miles < 100 ? (miles < 10 ? '00' + miles : '0' + miles) : miles)

document.getElementById('txtcronometro').innerText = format
}

