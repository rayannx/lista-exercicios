let input = document.getElementById("input-tarefa");
let botao = document.getElementById("btn-adicionar");
let lista = document.getElementById("lista-tarefas");




botao.addEventListener("click", function () {

    let texto = input.value;
    if (texto.trim() === " ") return
    let li = document.createElement("li");
    li.textContent = texto;
    lista.appendChild(li);
    input.value = ""

    //remover um item da lista
    li.addEventListener("click", function () {
        li.remove();
    });
});