const salario = 1520;
if(salario <= 1412){
    let calculo1 = salario * 0.50;
    let resulta1 = calculo1 + salario;
console.log("Salario = R$", salario," Reajustado para = R$", resulta1);
} if(salario > 1412) {
 let calculo2 = salario * 0.40;
 let resulta2 = calculo2 + salario;
console.log("Salario = R$", salario," Reajustado para = R$", resulta2);
}