let idade = 67;
if(idade < 16){
    console.log("Não Eleitor");
}
if(idade >= 18 && idade <= 65){
    console.log("Eleitor Obrigatório");
}
if(idade >= 16 && idade < 18 || 65){
    console.log("Eleitor Facultativo")
}