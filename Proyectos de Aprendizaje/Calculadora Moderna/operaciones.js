
const acciones={
    limpiarPizarra: ()=>reiniciarPizarra(),
    digito:(boton)=>{const valor=escribir(boton); guardarEstado(valor)},
    operar:()=>estado.previo = operar(estado.previo, estado.actual, estado.operador),
}

padreVigilante.addEventListener("click", (evento) => {
  
const boton = evento.target.closest("[data-accion]");

if(boton){

    const tarea = boton.dataset.accion;
    acciones[tarea](boton);
}
});
