const padreVigilante = document.querySelector(".calculadora");
const pizarra = document.querySelector(".visual");
let pizarraOculta="";

let digito = {
  valor: [],
  posicion: [],
  tipo: [],
};
const estado = {
  actual: 0,
  operador: "",
  previo: 0,
};

padreVigilante.addEventListener("click", (evento) => {
  if (evento.target.closest(".boton")) {
    let valor = escribir(evento.target);

    if (evento.target.closest(".numero, .operador")) {
   
      guardarEstado(evento.target);
      console.log(`Estado: ${JSON.stringify( estado)}`);
    } 
  } else if (evento.target.closest(".igual")) {
    
   estado.previo= operar(estado.previo,estado.actual,estado.operador);
  }
});

function operar(primero1, segundo2, operador) {
  let acumulado = 0;

  let primero=Number(primero1);
  let segundo=Number(segundo2);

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

  
  pizarra.value = `${pizarra.value} = ${acumulado}`;

  return acumulado;
}

function escribir(numero) {
  const visual = document.querySelector(".visual");

  visual.value = `${visual.value}${numero.innerHTML}`;
pizarraOculta=`${pizarraOculta}${numero.textContent.trim()}`
  console.log(visual.value.length);
  return numero.innerHTML;
}

function guardarEstado(numero){
console.log(numero);
const valor=numero.textContent.trim();
if(!Number.isNaN(Number(valor))){
estado.actual=pizarraOculta;

}else{
    console.log("antes"+estado.operador);
    if(estado.operador===""){
            console.log("entre dentro"&estado.operador);
    estado.previo=estado.actual;
    estado.actual=0;
    estado.operador=valor;
    pizarraOculta="";
    }else{
 console.log("entre segundo"&estado.operador);

    estado.actual=0;
    estado.operador=valor;
    pizarraOculta="";

    }
}
    
}