function somar(){
    
    //pegando os valores html e convertendo para number no JS
    const n1 = Number(document.getElementById ("num1").value);
    const n2 = Number(document.getElementById ("num2").value);

    //somando os valores 
    const soma= n1 + n2;

    //colocando resultado no html 
    document.getElementById("Resultadosoma").textContent= "A soma é: " + soma;

}

function subtração(){
    const n1 = Number(document.getElementById ("num1").value);
    const n2 = Number(document.getElementById ("num2").value);

    const subtração= n1 - n2;

    document.getElementById("Resultadosub").textContent= "A subtração é: " + subtração;

}

function multiplicação(){
    const n1 = Number(document.getElementById ("num1").value);
    const n2 = Number(document.getElementById ("num2").value);

    const multiplicação= n1*n2;

    document.getElementById("Resultadomulti").textContent= "A multiplicação é: " + multiplicação;


}

function divisão(){
    const n1 = Number(document.getElementById ("num1").value);
    const n2 = Number(document.getElementById ("num2").value);

    const divisão= n1/n2;

    document.getElementById("Resultadodiv").textContent= "A divisão é: " + divisão;


}
