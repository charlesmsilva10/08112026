let tarefas = [];
let tarefasVisiveis = [];
let pendentes = [];
let ativas = [];
let filtroAtual = "todas";
let proximoId = 1;

let inputTarefa = document.getElementById("inputTarefa");
let btnCriar = document.getElementById("btnCriar");
let listaTarefas = document.getElementById("listaTarefas");
let contador = document.getElementById("contador");
let btnLimpar = document.getElementById("btnLimpar");
let btnConcluidas = document.getElementById("btnConcluidas");
let btnPendentes = document.getElementById("btnPendentes");
let btnTodas = document.getElementById("btnTodas")

btnTodas.addEventListener("click", function () {
    filtroAtual = "todas"
    renderizar()
})

btnPendentes.addEventListener("click", function () {
    filtroAtual = "pendentes";
    let tarefasFiltradas = tarefas.filter(t => t.status == false);
    pendentes = tarefasFiltradas;
    renderizar();
})

btnConcluidas.addEventListener("click", function () {
    filtroAtual = "ativo";
    let tarefasFiltradas = tarefas.filter(t => t.status != false);
    ativas = tarefasFiltradas;
    renderizar();
})

btnLimpar.addEventListener("click", function () {
    tarefas = [];
    renderizar();
})

function renderizar() {
    listaTarefas.innerHTML = "";
    if (filtroAtual == "todas") {
        tarefasVisiveis = tarefas;
    } else if (filtroAtual == "pendentes") {
        tarefasVisiveis = pendentes;
    } else {
        tarefasVisiveis = ativas;
    }



    contador.textContent = tarefasVisiveis.length;

    tarefasVisiveis.forEach(function (tarefa) {
        let check = document.createElement("input");
        check.type = "checkbox"
        check.checked = tarefa.status;
        check.addEventListener("click", function () {
            concluirTarefa(tarefa.id);
        })

        let li = document.createElement("li");

        let span = document.createElement("span");
        span.textContent = tarefa.texto;

        let button = document.createElement("button");
        button.textContent = "Editar";
        button.addEventListener("click", function () {
            editarTarefa(tarefa.id)
        })

        let buttonExcluir = document.createElement("button");
        buttonExcluir.textContent = "Excluir";
        buttonExcluir.addEventListener("click", function () {
            deletarTarefa(tarefa.id);
        })



        li.appendChild(check);
        li.appendChild(span);
        li.appendChild(button);
        li.appendChild(buttonExcluir);


        listaTarefas.appendChild(li)
    })
}
function concluirTarefa(id) {
    let tarefaFiltrada = tarefas.find(t => t.id == id);
    tarefaFiltrada.status = !tarefaFiltrada.status;
    renderizar();
}

function adicionarTarefa() {
    let texto = inputTarefa.value;

    let tarefa = {
        id: proximoId,
        texto,
        status: false
    }
    proximoId++;
    tarefas.push(tarefa);
    inputTarefa.value = "";
    renderizar();

};

function editarTarefa(id) {
    let tarefaFiltrada = tarefas.find(t => t.id == id);
    let novoTexto = prompt("Editar tarefa: ", tarefaFiltrada.texto);

    if (novoTexto == null || novoTexto == "") {
        return;
    }

    tarefaFiltrada.texto = novoTexto;
    renderizar();

}

function deletarTarefa(id) {
    tarefas = tarefas.filter(t => t.id != id)
    console.log(tarefas)
    renderizar()
}


btnCriar.addEventListener("click", adicionarTarefa);
inputTarefa.addEventListener("keydown", function (event) {
    if (event.key == "Enter") {
        adicionarTarefa();
    }
});

renderizar();