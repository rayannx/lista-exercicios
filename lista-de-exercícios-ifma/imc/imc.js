
function calcularImc(){
    let peso = parseFloat(document.getElementById("input-peso").value);
    let altura = parseFloat(document.getElementById("input-altura").value);
    let imc = peso / (altura * altura);
    console.log("Peso " + peso + " kg");
    document.getElementById("resultado").value = "Seu imc é: " + imc.toFixed(2);
    
}

let button = document.getElementById("btn-adicionar");
button.addEventListener("click", calcularImc);


