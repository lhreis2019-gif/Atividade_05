const num = 2025;
let calcul = Math.trunc(num / 100);
let resto = num % 100;
let sub = Math.pow ( calcul + resto,2)
if(sub == num){
    console.log("Possui a caracteristica");
}
if(sub != num){
    console.log("Não possui a Caracteristica");
}