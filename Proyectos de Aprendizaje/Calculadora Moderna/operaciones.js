function separar(digito) {
  
  let operacion = [];
  operacion[0] = Number(digito.valor[0]);
 operacion[2]=0;
  for (let j = 1; j < digito.valor.length; j++) {
  

    if (!Number.isNaN(Number(digito.valor[j]))) {
     console.log("entre primer if del for "+j+" "+digito.valor[j]);
        operacion[0];
      operacion[0] = operacion[0] * 10 + Number(digito.valor[j]);
   
    } else if (operacion[1] === undefined) {
     
      operacion[1] = digito.valor[j];
      const inicio = digito.posicion[j];
     
      for (let k = inicio; k < digito.valor.length; k++) {

    
 console.log("digito.valor[k]: "+Number(digito.valor[k]));
        if (!Number.isNaN(Number(digito.valor[k]))) {
           
          operacion[2] = operacion[2] * 10 + Number(digito.valor[k]);
        
console.log("K="+k);
console.log("digito.valor.length="+digito.valor.length);
             if(k===digito.valor.length-1){
            
             
            return operacion;
             }
        }else{

             
            return operacion;
        }
      }
    } else {
        
      return operacion;
    }
  }

  return operacion;
   
}
