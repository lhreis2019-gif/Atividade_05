const A = 1;
const B = 2;
const C = 3;
let calcular = Math.pow(B,2) - (4 * A * C);

if(calcular < 0){
    console.log("Raízes Imaginarias");
}
if(calcular == 0){
    console.log("Raiz Unica");
}
if(calcular > 0){
    console.log("Raizes Distintas");
}