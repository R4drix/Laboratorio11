let numerosPares=0;
let numerosImpares=0;

for(let i=0;i<10;i++){
    let numero=parseInt(prompt("Introduzca un numero"));
    if(numero%2==0){
        numerosPares++;
    }
    else{
        numerosImpares++;
    }
}
console.log("Cantidad de numeros impares: ", numerosImpares);
console.log("Cantidad de numeros pares: ", numerosPares);