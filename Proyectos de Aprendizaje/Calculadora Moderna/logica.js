const padreVigilante = document.querySelector(".calculadora");
const pizarra = document.querySelector(".visual");
let pizarraOculta = "";

const estado = {
  actual: 0,
  operador: "",
  previo: 0,
};
/**
PRIMER VIGILANTE
 */
/*padreVigilante.addEventListener("click", (evento) => {
  
  if (evento.target.closest(".boton")) {
    const valor = escribir(evento.target);

    if (evento.target.closest(".numero, .operador, .separadorDecimal")) {
      guardarEstado(valor);
      console.log(`Estado: ${JSON.stringify(estado)}`);
    }
  } else if (evento.target.closest(".igual")) {
    estado.previo = operar(estado.previo, estado.actual, estado.operador);
  }
});*/


function operar(primero1, segundo2, operador) {
  let acumulado = 0;

  const primero = Number(primero1);
  const segundo = Number(segundo2);

  switch (operador) {
    case "+": {
      acumulado = primero + segundo;
      break;
    }
    case "-": {
      acumulado = primero - segundo;
      break;
    }
    case "*": {
      acumulado = primero * segundo;
      break;
    }
    case "/": {
      acumulado = primero / segundo;
      break;
    }
    default:
      console.log("Revisar");
      break;
  }

  console.log(acumulado);

  //pizarra.value = `${pizarra.value} = ${acumulado}`; se utilizara para guardar un historial de calculos proximamente.
  const mostrarPizarra = String(acumulado).replace(".", ",");
  console.log("mostrar: " + mostrarPizarra);
 reiniciarPizarra(mostrarPizarra);
  return acumulado;
}

function escribir(numero) {
  const valor = numero.dataset.escritura ?? numero.textContent.trim();
  pizarra.value = `${pizarra.value}${numero.textContent.trim()}`;
  pizarraOculta = `${pizarraOculta}${valor}`;
  return valor;
}

function guardarEstado(valor) {
  let esNumero;

  if (valor !== ".") {
    esNumero = !Number.isNaN(Number(valor));
    console.log("primero " + esNumero);
  } else {
    esNumero = true;
    console.log("segundo ", esNumero);
  }

  console.log(esNumero);

  if (esNumero) {
    estado.actual = pizarraOculta;
  } else {
    if (estado.operador === "") {
      estado.previo = estado.actual;
    }

    estado.actual = 0;
    estado.operador = valor;
    pizarraOculta = "";
  }
}

function reiniciarPizarra(estadoPredeterminado = 0) {
  
  pizarra.value = estadoPredeterminado;

if (estadoPredeterminado===0){
  pizarraOculta=0;
  estado.actual= 0;
  estado.operador= "";
  estado.previo= 0;
   
}
 
}
