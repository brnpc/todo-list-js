const botaoAdicionar = document.getElementById("btnAdicionar");
const inputTarefa = document.getElementById("novaTarefa");
const lista = document.getElementById("listaDeTarefas");

function adicionarTarefa(){
    let textoTarefa = inputTarefa.value;

    if(textoTarefa === "") {
        alert("Porfavor, digite uma tarefa!");
        return;
    }
    const novaLinha = document.createElement("li");
    novaLinha.innerText = textoTarefa;
    novaLinha.addEventListener("click", function(){
        novaLinha.remove();
    })

    lista.appendChild(novaLinha);

    inputTarefa.value = "";
}


botaoAdicionar.addEventListener("click", adicionarTarefa);