let padreVigilante = document.querySelector(".calculadora");
let digito={
    valor:[],
    posicion:[],
tipo:[]
};


padreVigilante.addEventListener("click", (evento) => {
  if (evento.target.closest(".boton")) {
    let valor=escribir(evento.target);

    if (evento.target.closest(".numero")) {
guardarNumero(digito,valor);

    } else if (evento.target.closest(".operador")) {
guardarOperador(digito,valor);

    } 
  }else if (evento.target.closest(".igual")){
       const operacion=separar(digito)
       console.log(JSON.stringify(operacion));
        operar(operacion[0],operacion[2],operacion[1]);
    }
  
});

function operar(primero,segundo, operador){
let acumulado=0;



Number(primero);
Number(segundo);





   switch (operador) {
    case "+":{ acumulado=primero+segundo;break}
    case "-": { acumulado=primero-segundo;break}
    case "*": {acumulado=primero*segundo;  break}
    case "/": {acumulado=primero/segundo;break}
    default:console.log("Revisar");
      break;
   }
primero=acumulado;
segundo="";
operador="";





    console.log(acumulado);

let pizarra=document.querySelector(".visual");
pizarra.value=`${pizarra.value} = ${acumulado}`
}

function escribir(numero) {
  const visual = document.querySelector(".visual");

  visual.value = `${visual.value}${numero.innerHTML}`;

  console.log(visual.value.length);
return numero.innerHTML;
}

function guardarNumero(digito,valor){
     const visual = document.querySelector(".visual");
digito.valor[digito.valor.length]=valor;
digito.posicion[digito.valor.length-1]=visual.value.length;
digito.tipo[digito.valor.length-1]="numero"


}

function guardarOperador(digito,valor){
     const visual = document.querySelector(".visual");
digito.valor[digito.valor.length]=valor;
digito.posicion[digito.valor.length-1]=visual.value.length;
digito.tipo[digito.valor.length-1]="operador"




}