let suma=0;
for(let i=1;i<=5;i++){
    let nota=parseInt(prompt("Introduce la nota numero ", i))
    if(nota<=20 && nota>=0){
        suma+=nota;
    }
}
console.log("Promedio: ", suma/5);