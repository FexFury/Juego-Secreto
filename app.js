let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
numeroMaximo = 10;


function asignarTextoElemento(elemento,texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento(){
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    if(numeroDeUsuario === numeroSecreto){
        asignarTextoElemento("p", `Acertaste el numero en ${intentos} ${(intentos === 1) ? "intento" : "intentos"} `);
        document.getElementById("reiniciar").removeAttribute("disabled");
    }else {
        if (numeroDeUsuario > numeroSecreto){
            asignarTextoElemento("p", "El numero es menor");
        }else{
            asignarTextoElemento("p", "El numero es mayor");
        }
        console.log (intentos);
        intentos ++;
        limpiarCaja();    
    }
    return;
}

function limpiarCaja() {
    document.querySelector("#valorUsuario").value = "";
    
}


function generarNumeroSecreto() {
    let numeroSorteado = Math.floor(Math.random()*numeroMaximo)+1;
    if(listaNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento("p", "Se sortearon todos los numeros disponibles");
    }else{
        if (listaNumerosSorteados.includes(numeroSorteado)){
        return generarNumeroSecreto();
         }else {
            listaNumerosSorteados.push(numeroSorteado);
            console.log(listaNumerosSorteados);
            console.log(numeroSorteado);
            return numeroSorteado;
            }
        }
}


function condicionesIniciales(){
    asignarTextoElemento('h1', 'Juego del número secreto');
    asignarTextoElemento('p', `Ingrese un numero del 1 al ${numeroMaximo}`);
    intentos = 1;
    numeroSecreto = generarNumeroSecreto();
}

function reiniciarJuego () {
    //Limpiar la caja
    limpiarCaja();
    //Indicar mensaje de inicio con el intervalo de numeros
    //Generar un nuevo numero aleatorio
    //Reiniciar el numero de intentos
    condicionesIniciales();
    //Deshabilitar el boton de nuevo juego
    document.querySelector("#reiniciar").setAttribute("disabled", "true");
}
condicionesIniciales();

